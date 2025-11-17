using System.Reflection.Metadata.Ecma335;
using IVR_Desigenr.Model;
using IVR_Desigenr.Repositroy;
//using IVR_Desigenr.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace IVR_Desigenr.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CompanyController : ControllerBase
    {
        private readonly CompanyRepository _repo;

        public CompanyController(CompanyRepository repo)
        {
            _repo = repo;
        }

        [HttpPost("add")]
        public IActionResult AddCompany([FromBody] Company company)
        {
            var result = _repo.AddCompany(company);
            if (result) return Ok(new { message = "Company Added Successfully" });
            return BadRequest("Failed to add company");
        }

        [HttpGet("all")]
        public IActionResult GetCompanies()
        {
            var data = _repo.GetCompanies();
            return Ok(data);
        }

        [HttpGet("search/{name}")]
        public IActionResult SearchCompany(string name)
        {
            var data = _repo.SearchCompany(name);
            return Ok(data);
        }

        [HttpPut("update/{id}")]
        public IActionResult UpdateCompany(int id, [FromBody] Company company)
        {
            company.Id = id;

            bool result = _repo.UpdateCompany(company);

            if (result)
                return Ok(new { message = "Company Updated Successfully" });

            return BadRequest(new { message = "Update Failed" });
        }



        // ---------------------- Delete Company ----------------------
        [HttpDelete("delete/{id}")]
        public IActionResult DeleteCompany(int id)
        {
            var result = _repo.DeleteCompany(id);

            if (result)
                return Ok(new { message = "Company deleted successfully" });

            return BadRequest(new { message = "Delete failed" });
        }

    }

}



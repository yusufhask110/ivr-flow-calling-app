using IVR_Desigenr.Model;
using IVR_Desigenr.Repositroy;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace IVR_Desigenr.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class IVRFlowController : ControllerBase
    {
        private readonly IVRFlowRepository _repo;
        public IVRFlowController(IVRFlowRepository repo) 
        {
        
         _repo = repo;
        }

        [HttpPost("add")]
        public IActionResult AddFlow([FromBody] IVRFlow flow)
        {
            var result = _repo.AddIvrFlow(flow);
            if (result)
                return Ok(new { message = "Flow saved successfully" });
            return BadRequest("Failed to save flow");
        }

        [HttpGet("company/{companyId}")]
        public IActionResult GetFlowByCompany(int companyId)
        {
            var data = _repo.GetIVRFlowByCompany(companyId);
            return Ok(data);
        }



        // ✅ Save all (delete + insert)
        [HttpPost("saveAll")]
        public IActionResult SaveAll([FromBody] List<IVRFlow> flowList)
        {
            if (flowList == null || flowList.Count == 0)
                return BadRequest("No flow data received.");

            int companyId = flowList[0].CompanyId;
            _repo.SaveIVRFlow(companyId, flowList);
            return Ok(new { message = "IVR Flow saved successfully!" });
        }




    }
}


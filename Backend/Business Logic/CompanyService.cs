//using IVR_Desigenr.Model;
//using IVR_Desigenr.Repositroy;

//namespace IVR_Desigenr.Services
//{
//    public class CompanyService
//    {
//        private readonly CompanyRepository _repo;

//        public CompanyService(CompanyRepository repo)
//        {
//            _repo = repo;
//        }

//        // ✅ Business logic: prevent duplicate company name
//        public string AddCompany(Company company)
//        {
//            var allCompanies = _repo.GetCompanies();

//            if (allCompanies.Any(c => c.appName.ToLower() == company.appName.ToLower()))
//            {
//                return "Company name already exists!";
//            }

//            bool result = _repo.AddCompany(company);
//            return result ? "Company added successfully!" : "Failed to add company.";
//        }

//        public List<Company> GetCompanies()
//        {
//            return _repo.GetCompanies();
//        }

//        public List<Company> SearchCompany(string name)
//        {
//            return _repo.SearchCompany(name);
//        }
//    }
//}

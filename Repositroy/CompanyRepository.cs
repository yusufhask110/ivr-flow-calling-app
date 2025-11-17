using IVR_Desigenr.Model;
using Microsoft.Data.SqlClient;
using System.Data;

namespace IVR_Desigenr.Repositroy
{
    public class CompanyRepository

    {

        private readonly string _connectionString;

        public CompanyRepository(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("IVRConnection");
        }

        public bool AddCompany(Company company)
        {
            

                using SqlConnection con = new SqlConnection(_connectionString);
                using SqlCommand cmd = new SqlCommand("sp_AddCompany", con);
                cmd.CommandType = CommandType.StoredProcedure;

                cmd.Parameters.AddWithValue("@AppName", company.appName);
                cmd.Parameters.AddWithValue("@Environment", company.Environment);
                cmd.Parameters.AddWithValue("@Purpose", company.Purpose);
                cmd.Parameters.AddWithValue("@AppType", company.AppType);
                cmd.Parameters.AddWithValue("@Insurance", company.Insurance);
                cmd.Parameters.AddWithValue("@InsuranceContact", company.InsuranceContact);

                con.Open();
                int rows = cmd.ExecuteNonQuery();
                return rows > 0;
            
           
        }

        public List<Company> GetCompanies()
        {
            List<Company> list = new();
            using SqlConnection con = new SqlConnection(_connectionString);
            using SqlCommand cmd = new SqlCommand("sp_GetCompanies", con);
            cmd.CommandType = CommandType.StoredProcedure;
            con.Open();

            SqlDataReader rdr = cmd.ExecuteReader();
            while (rdr.Read())
            {
                list.Add(new Company
                {
                    Id = (int)rdr["Id"],
                    appName = rdr["AppName"].ToString(),
                    Environment = rdr["Environment"].ToString(),
                    Purpose = rdr["Purpose"].ToString(),
                    AppType = rdr["AppType"].ToString(),
                    Insurance = rdr["Insurance"].ToString(),
                    InsuranceContact = rdr["InsuranceContact"].ToString()
                });
            }
            return list;
        }

        public List<Company> SearchCompany(string appName)
        {
            List<Company> list = new();
            using SqlConnection con = new SqlConnection(_connectionString);
            using SqlCommand cmd = new SqlCommand("sp_SearchCompany", con);
            cmd.CommandType = CommandType.StoredProcedure;
            cmd.Parameters.AddWithValue("@AppName", appName);
            con.Open();

            SqlDataReader rdr = cmd.ExecuteReader();
            while (rdr.Read())
            {
                list.Add(new Company
                {
                    Id = (int)rdr["Id"],
                    appName = rdr["AppName"].ToString(),
                    Environment = rdr["Environment"].ToString(),
                    Purpose = rdr["Purpose"].ToString(),
                    AppType = rdr["AppType"].ToString(),
                    Insurance = rdr["Insurance"].ToString(),
                    InsuranceContact = rdr["InsuranceContact"].ToString()
                });
            }
            return list;
        }

        public bool UpdateCompany(Company company)
        {
            using SqlConnection con = new SqlConnection(_connectionString);
            using SqlCommand cmd = new SqlCommand("sp_UpdateCompany", con);
            cmd.CommandType = CommandType.StoredProcedure;

            cmd.Parameters.AddWithValue("@Id", company.Id);
            cmd.Parameters.AddWithValue("@AppName", company.appName);   
            cmd.Parameters.AddWithValue("@Environment", company.Environment); 
            cmd.Parameters.AddWithValue("@Purpose", company.Purpose);   
            cmd.Parameters.AddWithValue("@AppType", company.AppType);   
            cmd.Parameters.AddWithValue("@Insurance", company.Insurance); 
            cmd.Parameters.AddWithValue("@InsuranceContact", company.InsuranceContact); 

            con.Open();
            int rows = cmd.ExecuteNonQuery();
            return true;
        }


        public bool DeleteCompany(int id)
        {
            using (SqlConnection con = new SqlConnection(_connectionString))
            {
                SqlCommand cmd = new SqlCommand("sp_DeleteCompany", con);
                cmd.CommandType = CommandType.StoredProcedure;

                cmd.Parameters.AddWithValue("@Id", id);

                con.Open();
                int rows = cmd.ExecuteNonQuery();

                return rows > 0;
            }
        }



    }
}

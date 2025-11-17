using System.Data;
using IVR_Desigenr.Model;
using Microsoft.Data.SqlClient;

namespace IVR_Desigenr.Repositroy
{
    public class IVRFlowRepository
    {
        private readonly string _connectionString;
        public IVRFlowRepository(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("IVRConnection");
        }

        //Add flow

        public bool AddIvrFlow(IVRFlow flow)
        {
            using SqlConnection conn = new SqlConnection(_connectionString);
            SqlCommand cmd = new SqlCommand("sp_AddIVRFlow", conn);
            cmd.CommandType = CommandType.StoredProcedure;

            cmd.Parameters.AddWithValue("@companyId", flow.CompanyId);
            cmd.Parameters.AddWithValue("@controlName", flow.ControlName);
            cmd.Parameters.AddWithValue("@Description", flow.Description);
            cmd.Parameters.AddWithValue("@TimeInSec", flow.TimeInSec);
            cmd.Parameters.AddWithValue("@value_number", flow.value_number);
            conn.Open();
            int rows = cmd.ExecuteNonQuery();
            return rows > 0;
        }
        // Get IVR Flow by CompanyId




        public List<IVRFlow> GetIVRFlowByCompany(int companyId)
        {
            List<IVRFlow> list = new();
            using SqlConnection con = new SqlConnection(_connectionString);
            using SqlCommand cmd = new SqlCommand("sp_GetIVRFlowByCompany", con);
            cmd.CommandType = CommandType.StoredProcedure;
            cmd.Parameters.AddWithValue("@CompanyId", companyId);
            con.Open();

            SqlDataReader rdr = cmd.ExecuteReader();
            while (rdr.Read())
            {
                list.Add(new IVRFlow
                {
                    Id = (int)rdr["Id"],
                    CompanyId = (int)rdr["CompanyId"],
                    ControlName = rdr["ControlName"].ToString(),
                    Description = rdr["Description"].ToString(),
                    TimeInSec = (int)rdr["TimeInSec"],
                    value_number = (int)rdr["value_number"],
                    
                });
            }
            return list;
        }


        // ✅ Save all controls (delete old + insert new)
        public void SaveIVRFlow(int companyId, List<IVRFlow> flowList)
        {
            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                conn.Open();

                // Step 1: Delete old records
                using (SqlCommand deleteCmd = new SqlCommand("sp_DeleteIVRFlowByCompany", conn))
                {
                    deleteCmd.CommandType = CommandType.StoredProcedure;
                    deleteCmd.Parameters.AddWithValue("@CompanyId", companyId);
                    deleteCmd.ExecuteNonQuery();
                }

                // Step 2: Insert new flow items
                foreach (var flow in flowList)
                {
                    using (SqlCommand insertCmd = new SqlCommand("sp_InsertIVRFlow", conn))
                    {
                        insertCmd.CommandType = CommandType.StoredProcedure;
                        insertCmd.Parameters.AddWithValue("@CompanyId", flow.CompanyId);
                        insertCmd.Parameters.AddWithValue("@ControlName", flow.ControlName);
                        insertCmd.Parameters.AddWithValue("@Description", flow.Description);
                        insertCmd.Parameters.AddWithValue("@TimeInSec", flow.TimeInSec);
                        insertCmd.Parameters.AddWithValue("@Value_Number", flow.value_number);
                        insertCmd.ExecuteNonQuery();
                    }
                }
            }
        }
    }
}




        
        




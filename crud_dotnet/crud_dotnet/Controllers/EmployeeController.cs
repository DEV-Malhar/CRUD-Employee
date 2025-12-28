using crud_dotnet.Data;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;

namespace crud_dotnet.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmployeeController : ControllerBase
    {
        private readonly EmployeeRepo _employeeRepo;

        public EmployeeController(EmployeeRepo employeeRepo)
        {
            _employeeRepo = employeeRepo;
        }

        [HttpPost("add")]
        public async Task<ActionResult> AddEmployeeAsync([FromBody] Employee model)
        {
            await _employeeRepo.AddEmployeeAsync(model);
            return Ok();
        }
        [HttpGet]
        public async Task<ActionResult> GetAllEmployees()
        {
           var employeelist = await _employeeRepo.GetAllEmployeeAsync();
            return Ok(employeelist);
        }
        [HttpGet("{id}")]
        public async Task<ActionResult> GetEmployeeById([FromRoute] int id)
        {
            var employee = await _employeeRepo.GetEmployeeByIdAsync(id);
            return Ok(employee);
        }
        [HttpPut("{id}")]
        public async Task<ActionResult> UpdateEmployee([FromRoute] int id, [FromBody] Employee model)
        {
            var updatedEmployee = await _employeeRepo.UpdateEmployeeAsync(id, model);
            return Ok(updatedEmployee);
        }
        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteEmployee([FromRoute]int id)
        {
            await _employeeRepo.DeleteEmployeeAsync(id);
            return Ok();
        }
    }
}
 
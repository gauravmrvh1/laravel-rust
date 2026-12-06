use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::numeric::Decimal;
use laravel::time::Timestamp;

#[model]
pub struct Employee {
    pub id: i64,
    pub name: String,
    pub email: String,
    pub phone: Option<String>,
    pub designation: String,
    pub salary: Decimal,

    #[default]
    pub status: bool,

    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[factory(Employee)]
pub struct EmployeeFactory;

impl EmployeeFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Employee> {
        create!(Employee {
            name: fake.name(),
            email: fake.unique().email(),
            phone: fake.phone_number(),
            designation: fake.pick(&[
                "Software Engineer",
                "Senior Software Engineer",
                "Team Lead",
                "Project Manager",
                "Technical Architect",
            ]).to_string(),
            salary: fake.decimal(30000..=150000, 2),
            status: fake.boolean(80),
        })
    }
}
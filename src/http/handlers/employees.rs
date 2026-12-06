use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use laravel::validation::{Rule, Rules, ValidatesRequest};
use serde::{Deserialize, Serialize};

use crate::models::Employee;

#[laravel::input(fills = Employee)]
#[validate(anyone)]
pub struct NewEmployee {
    #[validate(required, max_length(255))]
    pub name: String,
    #[validate(required, email, max_length(255), unique(Employee::email))]
    pub email: String,
    #[validate(max_length(255))]
    pub phone: Option<String>,
    #[validate(required, max_length(255))]
    pub designation: String,
    #[validate(min_value(0))]
    pub salary: laravel::numeric::Decimal,
    pub status: bool,
}

#[laravel::input(fills = Employee)]
pub struct UpdateEmployee {
    #[validate(required, max_length(255))]
    pub name: String,
    #[validate(required, email, max_length(255))]
    pub email: String,
    #[validate(max_length(255))]
    pub phone: Option<String>,
    #[validate(required, max_length(255))]
    pub designation: String,
    #[validate(min_value(0))]
    pub salary: laravel::numeric::Decimal,
    pub status: bool,
}

impl ValidatesRequest for UpdateEmployee {
    async fn authorize(_: &Request) -> laravel::Result<bool> {
        Ok(true)
    }

    async fn rules(&self, request: &Request, rules: Rules) -> laravel::Result<Rules> {
        let id = request.route("employee").and_then(decrypt_employee_id).or_abort(404)?;

        Ok(rules.field("email", [Rule::unique(Employee::email).ignore(id)]))
    }
}

#[derive(Deserialize, Serialize)]
pub struct EmployeeView {
    pub id: String,
    pub name: String,
    pub email: String,
    pub phone: Option<String>,
    pub designation: String,
    pub salary: laravel::numeric::Decimal,
    pub status: bool,
}

impl TryFrom<Employee> for EmployeeView {
    type Error = laravel::Error;

    fn try_from(employee: Employee) -> Result<Self, Self::Error> {
        Ok(Self {
            id: encrypt_employee_id(employee.id)?,
            name: employee.name,
            email: employee.email,
            phone: employee.phone,
            designation: employee.designation,
            salary: employee.salary,
            status: employee.status,
        })
    }
}

pub async fn index() -> laravel::Result<Page> {
    let employees: Vec<EmployeeView> = laravel::cache::remember(
        "employees:list:v1",
        5.minutes(),
        async || {
            Employee::query()
                .order_by(Employee::name.asc())
                .get()
                .await?
                .into_iter()
                .map(EmployeeView::try_from)
                .collect::<laravel::Result<Vec<_>>>()
        },
    )
    .await?;

    Ok(inertia::render("Employees/Index", props! { employees }))
}

pub async fn create() -> Page {
    inertia::render("Employees/Create", props! {})
}

pub async fn store(Valid(input): Valid<NewEmployee>) -> laravel::Result<Redirect> {
    let employee = create!(Employee { ..input }).await?;
    laravel::cache::forget("employees:list:v1").await?;
    let id = encrypt_employee_id(employee.id)?;

    Ok(Redirect::to(format!("/employees/{id}")))
}

pub async fn show(Params(id): Params<String>) -> laravel::Result<Page> {
    let employee = EmployeeView::try_from(find_employee(&id).await?)?;

    Ok(inertia::render("Employees/Show", props! { employee }))
}

pub async fn edit(Params(id): Params<String>) -> laravel::Result<Page> {
    let employee = EmployeeView::try_from(find_employee(&id).await?)?;

    Ok(inertia::render("Employees/Edit", props! { employee }))
}

pub async fn update(
    Params(id): Params<String>,
    Valid(input): Valid<UpdateEmployee>,
) -> laravel::Result<Redirect> {
    let mut employee = find_employee(&id).await?;
    update!(employee { ..input }).await?;
    laravel::cache::forget("employees:list:v1").await?;
    let id = encrypt_employee_id(employee.id)?;

    Ok(Redirect::to(format!("/employees/{id}")))
}

pub async fn destroy(Params(id): Params<String>) -> laravel::Result<Redirect> {
    let employee = find_employee(&id).await?;
    employee.delete().await?;
    laravel::cache::forget("employees:list:v1").await?;

    Ok(redirect!(index))
}

async fn find_employee(id: &str) -> laravel::Result<Employee> {
    let id = decrypt_employee_id(id).or_abort(404)?;

    Employee::find_or_fail(id).await
}

fn encrypt_employee_id(id: i64) -> laravel::Result<String> {
    let encrypted = laravel::crypt::encrypt_string(&id.to_string())?;

    Ok(encrypted.replace('+', "-").replace('/', "_").trim_end_matches('=').to_string())
}

fn decrypt_employee_id(id: &str) -> Option<i64> {
    let mut encrypted = id.replace('-', "+").replace('_', "/");
    encrypted.push_str(&"=".repeat((4 - encrypted.len() % 4) % 4));

    laravel::crypt::decrypt_string(&encrypted).ok()?.parse().ok()
}

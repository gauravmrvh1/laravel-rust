use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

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
#[validate(anyone)]
pub struct UpdateEmployee {
    #[validate(required, max_length(255))]
    pub name: String,
    #[validate(required, email, max_length(255), unique(Employee::email, ignore = route("employee")))]
    pub email: String,
    #[validate(max_length(255))]
    pub phone: Option<String>,
    #[validate(required, max_length(255))]
    pub designation: String,
    #[validate(min_value(0))]
    pub salary: laravel::numeric::Decimal,
    pub status: bool,
}

pub async fn index() -> laravel::Result<Page> {
    let employees = Employee::query().order_by(Employee::name.asc()).get().await?;

    Ok(inertia::render("Employees/Index", props! { employees }))
}

pub async fn create() -> Page {
    inertia::render("Employees/Create", props! {})
}

pub async fn store(Valid(input): Valid<NewEmployee>) -> laravel::Result<Redirect> {
    let employee = create!(Employee { ..input }).await?;

    Ok(redirect!(show, &employee))
}

pub async fn show(employee: Employee) -> Page {
    inertia::render("Employees/Show", props! { employee })
}

pub async fn edit(employee: Employee) -> Page {
    inertia::render("Employees/Edit", props! { employee })
}

pub async fn update(
    mut employee: Employee,
    Valid(input): Valid<UpdateEmployee>,
) -> laravel::Result<Redirect> {
    update!(employee { ..input }).await?;

    Ok(redirect!(show, &employee))
}

pub async fn destroy(employee: Employee) -> laravel::Result<Redirect> {
    employee.delete().await?;

    Ok(redirect!(index))
}

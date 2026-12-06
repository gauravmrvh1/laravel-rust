use laravel::db::seeder;
use laravel::model::create;

use crate::models::{Employee, User};

#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {

    // Create default user
    create!(User::factory() {
        name: "Test User",
        email: "test@example.com",
    })
    .await?;

    // Create 100 employees
    Employee::factory()
        .count(100)
        .create()
        .await?;

    Ok(())
}
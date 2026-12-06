use laravel::inertia::{self, Page, props};

pub async fn show() -> Page {
    tracing::info!("Welcome route hit: GET /");
    inertia::render("Welcome", props! { laravelVersion => laravel::VERSION })
}

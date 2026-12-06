use laravel::http::middleware::PreventRequestForgery;
use laravel::prelude::*;

use crate::http::handlers::{employees, welcome};

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);

    route.get("/employees", employees::index);
    route.get("/employees/create", employees::create);
    route.post("/employees", employees::store);
    route.get("/employees/{employee}", employees::show);
    route.get("/employees/{employee}/edit", employees::edit);
    route.put("/employees/{employee}", employees::update);
    route.delete("/employees/{employee}", employees::destroy);

    route
        .fallback(async || laravel::abort(404))
        .without_middleware::<PreventRequestForgery>();
}

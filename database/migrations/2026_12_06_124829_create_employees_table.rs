use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("employees", |table| {
            table.id();

            // Employee Information
            table.string("name");
            table.string("email");
            table.string("phone").nullable();
            table.string("designation");

            // Salary
            table.decimal("salary", 12, 2);

            // Employee Status
            table.boolean("status").default(true);

            // Unique Constraint
            table.unique("email");

            // Timestamps
            table.timestamps();
        })
        .await
}
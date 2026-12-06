import { Link } from '@inertiajs/react';

import EmployeeForm, { type EmployeeData } from './EmployeeForm';

const emptyEmployee: EmployeeData = {
    name: '',
    email: '',
    phone: '',
    designation: '',
    salary: '',
    status: true,
};

export default function Create() {
    return (
        <main className="min-h-screen bg-zinc-50 px-5 py-12 text-zinc-900">
            <div className="mx-auto max-w-2xl">
                <Link href="/employees" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">← Employees</Link>
                <section className="mt-6 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
                    <h1 className="text-2xl font-bold tracking-tight">Add employee</h1>
                    <p className="mb-7 mt-2 text-sm text-zinc-600">Enter the employee's details below.</p>
                    <EmployeeForm action="/employees" method="post" initialData={emptyEmployee} buttonLabel="Create employee" />
                </section>
            </div>
        </main>
    );
}

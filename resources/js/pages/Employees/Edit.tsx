import { Link } from '@inertiajs/react';

import EmployeeForm, { type EmployeeData } from './EmployeeForm';

interface Employee extends EmployeeData {
    id: number;
}

interface Props {
    employee: Employee;
}

export default function Edit({ employee }: Props) {
    const initialData: EmployeeData = {
        name: employee.name,
        email: employee.email,
        phone: employee.phone ?? '',
        designation: employee.designation,
        salary: String(employee.salary),
        status: employee.status,
    };

    return (
        <main className="min-h-screen bg-zinc-50 px-5 py-12 text-zinc-900">
            <div className="mx-auto max-w-2xl">
                <Link href={`/employees/${employee.id}`} className="text-sm font-medium text-zinc-600 hover:text-zinc-900">← Employee details</Link>
                <section className="mt-6 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
                    <h1 className="text-2xl font-bold tracking-tight">Edit employee</h1>
                    <p className="mb-7 mt-2 text-sm text-zinc-600">Update {employee.name}'s details.</p>
                    <EmployeeForm action={`/employees/${employee.id}`} method="put" initialData={initialData} buttonLabel="Save changes" />
                </section>
            </div>
        </main>
    );
}

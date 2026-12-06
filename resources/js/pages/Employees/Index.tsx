import { Link, useForm } from '@inertiajs/react';
import Swal from 'sweetalert2';

interface Employee {
    id: number;
    name: string;
    email: string;
    designation: string;
    salary: string | number;
    status: boolean;
}

interface Props {
    employees: Employee[];
}

export default function Index({ employees }: Props) {
    return (
        <main className="min-h-screen bg-zinc-50 px-5 py-12 text-zinc-900">
            <div className="mx-auto max-w-6xl space-y-8">
                <header className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-red-600">People</p>
                        <h1 className="mt-2 text-3xl font-bold tracking-tight">Employees</h1>
                        <p className="mt-2 text-zinc-600">Manage employee details and status.</p>
                    </div>
                    <Link href="/employees/create" className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700">Add employee</Link>
                </header>

                <section className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
                    {employees.length === 0 ? (
                        <div className="px-6 py-16 text-center text-zinc-500">No employees yet. Add one to get started.</div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-zinc-100 text-xs uppercase tracking-wide text-zinc-500">
                                    <tr><th className="px-6 py-4">Employee</th><th className="px-6 py-4">Designation</th><th className="px-6 py-4">Salary</th><th className="px-6 py-4">Status</th><th className="px-6 py-4">Actions</th></tr>
                                </thead>
                                <tbody className="divide-y divide-zinc-100">
                                    {employees.map((employee) => <tr key={employee.id} className="hover:bg-zinc-50">
                                        <td className="px-6 py-4"><Link href={`/employees/${employee.id}`} className="font-semibold hover:text-red-700">{employee.name}</Link><div className="mt-1 text-zinc-500">{employee.email}</div></td>
                                        <td className="px-6 py-4">{employee.designation}</td>
                                        <td className="px-6 py-4">{Number(employee.salary).toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                                        <td className="px-6 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${employee.status ? 'bg-emerald-100 text-emerald-800' : 'bg-zinc-100 text-zinc-600'}`}>{employee.status ? 'Active' : 'Inactive'}</span></td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <Link href={`/employees/${employee.id}/edit`} className="font-medium text-red-700 hover:underline">Edit</Link>
                                                <DeleteEmployeeButton id={employee.id} name={employee.name} />
                                            </div>
                                        </td>
                                    </tr>)}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}

function DeleteEmployeeButton({ id, name }: { id: number; name: string }) {
    const form = useForm('delete', `/employees/${id}`, {});

    return (
        <button
            type="button"
            disabled={form.processing}
            onClick={async () => {
                const result = await Swal.fire({
                    title: 'Delete employee?',
                    text: `Are you sure you want to delete ${name}? This action cannot be undone.`,
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#dc2626',
                    cancelButtonColor: '#71717a',
                    confirmButtonText: 'Yes, delete',
                    cancelButtonText: 'Cancel',
                    reverseButtons: true,
                });

                if (result.isConfirmed) form.submit();
            }}
            className="font-medium text-zinc-500 hover:text-red-700 disabled:opacity-50"
        >
            {form.processing ? 'Deleting…' : 'Delete'}
        </button>
    );
}

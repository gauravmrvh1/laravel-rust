import { Link, useForm } from '@inertiajs/react';
import Swal from 'sweetalert2';

interface Employee {
    id: string;
    name: string;
    email: string;
    phone: string | null;
    designation: string;
    salary: string | number;
    status: boolean;
    created_at: string;
}

interface Props {
    employee: Employee;
}

export default function Show({ employee }: Props) {
    const deletion = useForm('delete', `/employees/${employee.id}`, {});

    return (
        <main className="min-h-screen bg-zinc-50 px-5 py-12 text-zinc-900">
            <div className="mx-auto max-w-3xl">
                <Link href="/employees" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">← All employees</Link>
                <section className="mt-6 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div><p className="text-sm font-semibold uppercase tracking-widest text-red-600">Employee profile</p><h1 className="mt-2 text-3xl font-bold tracking-tight">{employee.name}</h1><p className="mt-2 text-zinc-600">{employee.designation}</p></div>
                        <span className={`rounded-full px-3 py-1 text-sm font-medium ${employee.status ? 'bg-emerald-100 text-emerald-800' : 'bg-zinc-100 text-zinc-600'}`}>{employee.status ? 'Active' : 'Inactive'}</span>
                    </div>
                    <dl className="mt-8 grid gap-6 border-t border-zinc-100 pt-6 sm:grid-cols-2">
                        <Detail label="Email" value={employee.email} />
                        <Detail label="Phone" value={employee.phone || '—'} />
                        <Detail label="Designation" value={employee.designation} />
                        <Detail label="Salary" value={Number(employee.salary).toLocaleString(undefined, { minimumFractionDigits: 2 })} />
                    </dl>
                    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-zinc-100 pt-6">
                        <Link href={`/employees/${employee.id}/edit`} className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700">Edit employee</Link>
                        <button onClick={async () => {
                            const result = await Swal.fire({
                                title: 'Delete employee?',
                                text: `Are you sure you want to delete ${employee.name}? This action cannot be undone.`,
                                icon: 'warning',
                                showCancelButton: true,
                                confirmButtonColor: '#dc2626',
                                cancelButtonColor: '#71717a',
                                confirmButtonText: 'Yes, delete',
                                cancelButtonText: 'Cancel',
                                reverseButtons: true,
                            });

                            if (result.isConfirmed) deletion.submit();
                        }} disabled={deletion.processing} className="rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50">Delete</button>
                    </div>
                </section>
            </div>
        </main>
    );
}

function Detail({ label, value }: { label: string; value: string }) {
    return <div><dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500">{label}</dt><dd className="mt-1.5 font-medium">{value}</dd></div>;
}

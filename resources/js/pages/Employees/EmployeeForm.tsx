import { Link, useForm } from '@inertiajs/react';

export interface EmployeeData {
    name: string;
    email: string;
    phone: string;
    designation: string;
    salary: string;
    status: boolean;
}

interface Props {
    action: string;
    method: 'post' | 'put';
    initialData: EmployeeData;
    buttonLabel: string;
}

const fields = [
    ['name', 'Name', 'text'],
    ['email', 'Email', 'email'],
    ['phone', 'Phone', 'tel'],
    ['designation', 'Designation', 'text'],
    ['salary', 'Salary', 'number'],
] as const;

export default function EmployeeForm({ action, method, initialData, buttonLabel }: Props) {
    const form = useForm(method, action, initialData);

    return (
        <form
            onSubmit={(event) => {
                event.preventDefault();
                form.submit();
            }}
            className="space-y-5"
        >
            {fields.map(([name, label, type]) => (
                <label key={name} className="block space-y-1.5 text-sm font-medium text-zinc-700">
                    <span>{label}</span>
                    <input
                        type={type}
                        name={name}
                        value={form.data[name]}
                        onChange={(event) => form.setData(name, event.target.value)}
                        required={name !== 'phone'}
                        min={type === 'number' ? '0' : undefined}
                        step={type === 'number' ? '0.01' : undefined}
                        className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-zinc-900 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                    />
                    {form.errors[name] && <span className="block text-xs text-red-600">{form.errors[name]}</span>}
                </label>
            ))}

            <label className="flex items-center gap-3 text-sm font-medium text-zinc-700">
                <input
                    type="checkbox"
                    checked={form.data.status}
                    onChange={(event) => form.setData('status', event.target.checked)}
                    className="size-4 rounded border-zinc-300 accent-red-600"
                />
                Active employee
            </label>
            {form.errors.status && <p className="text-xs text-red-600">{form.errors.status}</p>}

            <div className="flex items-center gap-3 pt-2">
                <button disabled={form.processing} className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50">
                    {form.processing ? 'Saving…' : buttonLabel}
                </button>
                <Link href="/employees" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">Cancel</Link>
            </div>
        </form>
    );
}

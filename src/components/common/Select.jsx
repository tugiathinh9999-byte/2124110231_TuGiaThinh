function Select({
    options = [],
    labelKey = "name",
    valueKey = "id",
    name,
    value,
    onChange,
    className = "",
}) {
    return (
        <select
            name={name}
            value={value}
            onChange={onChange}
            className={`
                w-full rounded-xl border border-slate-300 
                bg-slate-50 px-4 py-3 text-slate-900 
                outline-none transition
                focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200
                ${className}
            `}
        >
            <option value="">-- Chọn --</option>

            {options.map((item) => (
                <option key={item[valueKey]} value={item[valueKey]}>
                    {item[labelKey]}
                </option>
            ))}
        </select>
    );
}

export default Select;
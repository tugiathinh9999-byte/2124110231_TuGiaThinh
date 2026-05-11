import Button from "@/components/common/Button";

export default function CategoryMenu({ categories, params, setParams, category_name }) {
    return (
        <div className="w-full max-w-xs bg-white rounded-xl shadow-md p-4 space-y-3">

            {/* Title */}
            <h2 className="text-lg font-semibold text-gray-800">
                Danh mục
            </h2>

            {/* List */}
            <div className="space-y-2">
                {categories.map((cat) => (
                    <Button key={cat.cat_id} params={params} setParams={setParams} category_name={cat.cat_name}>
                        {cat.cat_name}
                    </Button>
                ))}
            </div>

        </div>
    );
}
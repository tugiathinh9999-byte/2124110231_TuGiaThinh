export const validateRegister = ({ username, fullname, email, pass,
    confirm_password,
}) => {
    const errors = {};
    if (!username) {
        errors.username = "Vui lòng nhập tên đăng nhập";
    } if (!fullname) {
        errors.fullname = "Vui lòng nhập họ ten";
    } if (!email) {
        errors.email = "Vui lòng nhập email";
    } if (!pass) {
        errors.pass = "Vui lòng nhập mật khẩu";
    } else if (pass.length < 6) {
        errors.pass = "Mật khẩu phải >= 6 ký tự";
    } if (!confirm_password) {
        errors.confirm_password = "Vui lòng nhập lại mật khẩu";
    } else if (pass !== confirm_password) {
        errors.confirm_password = "Mật khẩu không khớp";
    }
    return errors;
};
export function isEmpty(obj) {
    return Object.keys(obj).length === 0;
}
export const validateLogin = ({ username, pass }) => {
    const errors = {};
    if (!username) {
        errors.username = "Vui lòng nhập tên đăng nhập";
    } if (!pass) {
        errors.pass = "Vui lòng nhập mật khẩu";
    } else if (pass.length < 6) {
        errors.pass = "Mật khẩu phải >= 6 ký tự";
    }
    return errors;
};

export const validateProduct = (data) => {
    const errors = {};
    const { product_name, alias, cat_id, brand_id, detail, summary, price, sale_price, image } = data;

    if (!data.product_name) {
        errors.product_name = "Vui lòng nhập tên sản phẩm";
    } else if (data.product_name.trim().length < 3) {
        errors.product_name = "Tên sản phẩm phải >= 3 ký tự";
    }

    if (!data.alias) {
        errors.alias = "Vui lòng nhập alias (slug)";
    } else if (!/^[a-z0-9-]+$/.test(alias)) {
        errors.alias = "Alias chỉ chứa chữ thường, số và dấu gạch ngang";
    }

    if (!data.cat_id || String(data.cat_id).trim() === "") {
        errors.cat_id = "Vui lòng chọn danh mục";
    }

    if (!data.brand_id || String(data.brand_id).trim() === "") {
        errors.brand_id = "Vui lòng chọn thương hiệu";
    }

    if (!data.detail) {
        errors.detail = "Vui lòng nhập chi tiết sản phẩm";
    } else if (data.detail.trim().length < 10) {
        errors.detail = "Chi tiết phải >= 10 ký tự";
    }

    if (!data.summary) {
        errors.summary = "Vui lòng nhập mô tả tóm tắt";
    } else if (data.summary.trim().length < 5) {
        errors.summary = "Mô tả tóm tắt phải >= 5 ký tự";
    }

    if (!data.price) {
        errors.price = "Vui lòng nhập giá sản phẩm";
    } else if (isNaN(data.price) || Number(data.price) <= 0) {
        errors.price = "Giá phải là số dương";
    }

    if (data.sale_price && (isNaN(data.sale_price) || Number(data.sale_price) < 0)) {
        errors.sale_price = "Giá bán phải là số >= 0";
    }

    if (data.sale_price && data.price && Number(data.sale_price) >= Number(data.price)) {
        errors.sale_price = "Giá bán phải < giá gốc";
    }

    return errors;
};

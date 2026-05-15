import "./ServiceFilter.scss";

function ServiceFilter({
    filters,
    setFilters,
    categories = [],
}) {

    // ================= HANDLE CHANGE =================
    const handleChange = (key, value) => {

        setFilters((prev) => ({
            ...prev,
            [key]: value,
            page: 1,
        }));
    };

    return (

        <div className="service-filter">

            {/* SEARCH */}
            <div className="service-filter__group">

                <label className="service-filter__label">
                    Tìm kiếm
                </label>

                <input
                    type="text"
                    placeholder="Nhập tên dịch vụ..."
                    value={filters.keyword || ""}
                    onChange={(e) =>
                        handleChange("keyword", e.target.value)
                    }
                    className="service-filter__input"
                />

            </div>

            {/* CATEGORY */}
            <div className="service-filter__group">

                <label className="service-filter__label">
                    Danh mục
                </label>

                <select
                    value={filters.categoryId || ""}
                    onChange={(e) =>
                        handleChange("categoryId", e.target.value)
                    }
                    className="service-filter__select"
                >

                    <option value="">
                        Tất cả danh mục
                    </option>

                    {categories.map((category) => (

                        <option
                            key={category.id}
                            value={category.id}
                        >
                            {category.name}
                        </option>

                    ))}

                </select>

            </div>

            {/* MIN PRICE */}
            <div className="service-filter__group">

                <label className="service-filter__label">
                    Giá tối thiểu
                </label>

                <input
                    type="number"
                    placeholder="0"
                    value={filters.minPrice || ""}
                    onChange={(e) =>
                        handleChange("minPrice", e.target.value)
                    }
                    className="service-filter__input"
                />

            </div>

            {/* MAX PRICE */}
            <div className="service-filter__group">

                <label className="service-filter__label">
                    Giá tối đa
                </label>

                <input
                    type="number"
                    placeholder="10000000"
                    value={filters.maxPrice || ""}
                    onChange={(e) =>
                        handleChange("maxPrice", e.target.value)
                    }
                    className="service-filter__input"
                />

            </div>

            {/* SORT */}
            <div className="service-filter__group">

                <label className="service-filter__label">
                    Sắp xếp
                </label>

                <select
                    value={filters.sort || ""}
                    onChange={(e) =>
                        handleChange("sort", e.target.value)
                    }
                    className="service-filter__select"
                >

                    <option value="">
                        Mặc định
                    </option>

                    <option value="price_asc">
                        Giá tăng dần
                    </option>

                    <option value="price_desc">
                        Giá giảm dần
                    </option>

                    <option value="name_asc">
                        Tên A-Z
                    </option>

                    <option value="name_desc">
                        Tên Z-A
                    </option>

                </select>

            </div>

        </div>

    );
}

export default ServiceFilter;
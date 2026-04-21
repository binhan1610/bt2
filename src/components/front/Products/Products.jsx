import React, { useState } from 'react';
import './Style.css';
import '../../../App.css';
import Logo from '../../../assets/img/title_base.webp';
import { FaShoppingCart } from 'react-icons/fa';

// Đảm bảo bạn đã có thẻ <ToastContainer /> ở file App.js nhé
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import DataProducts from '../../back/Data/DataProducts';

const Products = ({ handleAddProduct }) => {
    // 1. Lấy và kiểm tra dữ liệu từ LocalStorage
    const localData = localStorage.getItem('product');
    let sanpham;

    if (!localData) {
        sanpham = DataProducts;
        localStorage.setItem('product', JSON.stringify(DataProducts));
    } else {
        sanpham = JSON.parse(localData);
    }

    // 2. Lọc danh sách theo Category
    const HotTea = sanpham.filter(el => el.type === 'HotTea');
    const FoodTea = sanpham.filter(el => el.type === 'FoodTea');
    const Smoothies = sanpham.filter(el => el.type === 'Smoothies');
    const Cake = sanpham.filter(el => el.type === 'Cake');

    // 3. Khởi tạo State quản lý dữ liệu hiển thị và Tab đang chọn
    const [typeOfTea, setTypeOfTea] = useState(HotTea);
    const [activeTab, setActiveTab] = useState('HotTea');

    return (
        <div>
            <div className="Menu-item">
                <div className="product--content">
                    <div className="content-img">
                        <img src={Logo} alt="Menu Logo" />
                    </div>
                    <div className="content-title">
                        <h1>MENU HÔM NAY</h1>
                    </div>
                </div>
                
                {/* 4. Menu Tabs - Gắn class 'active' linh hoạt dựa vào State */}
                <ul className="check-list">
                    <li className={`check-list-item ${activeTab === 'HotTea' ? 'active' : ''}`}>
                        <div 
                            className='check-list-item-link' 
                            onClick={() => {
                                setTypeOfTea(HotTea);
                                setActiveTab('HotTea');
                            }} 
                        >
                            Trà nóng
                        </div>
                    </li>
                    <li className={`check-list-item ${activeTab === 'FoodTea' ? 'active' : ''}`}>
                        <div 
                            className='check-list-item-link' 
                            onClick={() => {
                                setTypeOfTea(FoodTea);
                                setActiveTab('FoodTea');
                            }}
                        >
                            Trà hoa quả
                        </div>
                    </li>
                    <li className={`check-list-item ${activeTab === 'Smoothies' ? 'active' : ''}`}>
                        <div 
                            className='check-list-item-link' 
                            onClick={() => {
                                setTypeOfTea(Smoothies);
                                setActiveTab('Smoothies');
                            }}
                        >
                            Smoothies
                        </div>
                    </li>
                    <li className={`check-list-item ${activeTab === 'Cake' ? 'active' : ''}`}>
                        <div 
                            className='check-list-item-link' 
                            onClick={() => {
                                setTypeOfTea(Cake);
                                setActiveTab('Cake');
                            }}
                        >
                            Bánh ngọt
                        </div>
                    </li>
                </ul>
            </div>

            {/* 5. Render danh sách sản phẩm */}
            <div className="list-tea">
                {typeOfTea.map((el) => (
                    // Dùng el.id làm key thay vì index để React tối ưu tốt hơn
                    <div key={el.id} className="box-tea">
                        <div className="img-tea">
                            <img src={el.image} alt={el.title} />
                        </div>
                        <div className="tea-info">
                            <div className="info-left">
                                <div>{el.title.toUpperCase()}</div>
                                <p>Giá: <strong>{el.price}đ</strong></p>
                            </div>
                            <div className="shopping-cart-button">
                                <FaShoppingCart 
                                    onClick={() => {
                                        handleAddProduct(el);
                                        toast.success("Đã thêm vào giỏ hàng!", { position: "top-center" });
                                    }} 
                                    style={{ cursor: 'pointer' }} // Thêm css nhỏ để con trỏ chuột biến thành bàn tay
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Products;
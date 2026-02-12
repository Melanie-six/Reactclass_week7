import { Outlet, Link, useNavigate } from "react-router"
import axios from "axios";
import * as bootstrap from "bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
import useMessage from "../hooks/useMessage";
const API_BASE = import.meta.env.VITE_API_BASE;


function AdminLayout() {
  const navigate = useNavigate();
  const { showSuccess, showError } = useMessage();


  const handleLogout = async () => {
    try {
      const response = await axios.post(`${API_BASE}/logout`);
    } catch(error) {
      showError("登出失敗");
    } finally {
      document.cookie = "hexToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      axios.defaults.headers.common['Authorization'] = '';
      navigate("/login");
      showSuccess("登出成功");
    }
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">法式手工甜點</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div className="navbar-nav w-100 mx-3">
              
              <Link className="nav-link" to="/admin/products">後台產品列表</Link>
              <Link className="nav-link" to="/admin/orders">後台訂單管理</Link>
              <div className="vr mx-3"></div>
              <div className=" d-flex align-items-center">
              <button type="button" className="nav-link btn btn-link text-danger" 
                onClick={handleLogout}
                style={{ textDecoration: 'none' }} >
                <i className="bi bi-box-arrow-right"></i>
                <span>登出</span></button>
              </div>
            </div>
          </div>
        </div>
      </nav>
      <div className="container p-3">
        <Outlet />
      </div>
      <footer className="text-center">法式手工甜點 @ 版權所有</footer>
    </>
  )
}

export default AdminLayout

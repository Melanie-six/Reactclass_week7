import { RotatingSquare } from "react-loader-spinner";
import 'bootstrap/dist/css/bootstrap.min.css';



function LoadingPage() {
    return (
        // <div style={{
        //     position: 'fixed',
        //     top: 0,
        //     left: 0,
        //     width: '100vw',
        //     height: '100vh',
        //     display: 'flex',
        //     justifyContent: 'center',
        //     alignItems: 'center',
        //     backgroundColor: 'rgba(255, 255, 255, 0.3)', // 極淡的白
        //     backdropFilter: 'blur(8px)',               // 毛玻璃模糊效果
        //     WebkitBackdropFilter: 'blur(8px)',         // 支援 Safari
        //     zIndex: 9999
        // }}>
        //     <RotatingSquare color="#4fa94d" />
        // </div>
        <div className="fixed-top w-100 vh-100 d-flex justify-content-center align-items-center bg-white bg-opacity-75" 
             style={{ zIndex: 9999 }}>
            <div className="text-center">
                <RotatingSquare
                    visible={true}
                    height="100"
                    width="100"
                    color="#4fa94d"
                />
                <p className="mt-3 fw-bold text-secondary">驗證身分中...</p>
            </div>
        </div>
    )
}

export default LoadingPage;
# ReactClass Week6 專案

一個使用 React、React Router、Redux Toolkit 與 Vite 打造的 SPA 範例專案，包含前台購物流程與後台管理介面（產品與訂單管理）。此專案為練習作業，用來演練 REST API 串接、狀態管理、表單驗證、上傳、以及分頁等功能。

## 主要功能

- 後台管理
	- 產品列表：取得 / 新增 / 刪除 / 更新 產品 API
	- 編輯產品狀態（啟用 / 停用）
	- 產品詳細 Modal 與圖片上傳功能
	- 產品分頁功能
	- 訂單管理頁面
	- 登出會清空 cookie

- 前台
	- 首頁、關於頁面
	- 產品列表、檢視單一產品
	- 加入購物車、調整數量
	- 購物車管理（刪除單品、清空購物車）
	- 下單表單驗證與送出訂單（送出後清空購物車）
	- 節點上的 Loading 等待畫面
	- 登入頁面（表單驗證，登入成功可進入後台）

## 技術棧

- React 19
- Vite
- Redux Toolkit
- React Router
- Axios
- Bootstrap
- react-hook-form

（完整依賴請參考 `package.json`）

## 專案結構（重要檔案）

```
src/
	App.jsx
	main.jsx
	assets/
		all.css
		style.css
	components/
		LoadingPage.jsx
		MessageToast.jsx
		Modal.jsx
		Pagination.jsx
		ProductPage.jsx
		ProtectedRoute.jsx
		SingleProductModal.jsx
	hooks/
		useMessage.jsx
	layout/
		AdminLayout.jsx
	routes/
		index.jsx
	slice/
		messageSlice.js
	store/
		store.js
	views/
		Home.jsx
		Product.jsx
		Products.jsx
		Cart.jsx
		Login.jsx
		About.jsx
		NotFound.jsx
		admin/
			AdminOrder.jsx
			AdminProduct.jsx
```

## 快速開始（本機開發）

常用指令（在 `package.json`）：

- `npm run dev`：啟動 Vite 開發伺服器
- `npm run build`：建立生產環境檔案（dist）
- `npm run preview`：預覽 build 結果
- `npm run lint`：執行 ESLint 檢查
- `npm run deploy`：使用 `gh-pages` 將 `dist` 部署（若有設定 GitHub Pages）

## 注意事項 / 設定



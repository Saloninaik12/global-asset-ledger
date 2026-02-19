# Global Asset Ledger

Global Asset Ledger is a React-based application designed to efficiently render and filter 5000+ asset records while maintaining smooth UI performance.

## 🚀 Features

- Virtualized rendering to handle large datasets efficiently
- Debounced search input to prevent unnecessary filtering calls
- Optimized filtering logic using useMemo
- Category-based filtering system
- Smooth and responsive UI performance

## 🛠 Tech Stack

- React.js
- JavaScript (ES6+)
- CSS
- Library Used : React Virtuoso

## 📦 Installation & Setup

1. Clone the repository:

   git clone https://github.com/Saloninaik12/global-asset-ledger.git

2. Navigate to the project directory:

   cd global-asset-ledger

3. Install dependencies:

   npm install

4. Start the development server:

   npm start

The application will run at:
http://localhost:3000

## 🧠 Performance Optimization Techniques Used

### 1. Virtualization
Only the items visible in the viewport are rendered in the DOM, preventing performance issues caused by rendering all 5000 elements at once.

### 2. Debouncing
Search filtering is triggered only after the user stops typing, reducing unnecessary function calls.

### 3. useMemo
Filtering results are memoized and recalculated only when dependencies (search term or filters) change.

## 📹 Demo Video
(https://drive.google.com/file/d/1UoKKZjdwsmhwdyUQ9LlE-0ie1HzRk_kx/view?usp=sharing)

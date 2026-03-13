import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import { ProtectedRoute } from "./components/ProtectedRoute";

// Pages / Components
import Home from "./pages/Home";
import DepartmentForm from "./components/DepartmentForm";
import ExamForm from "./components/ExamForm";
import Events from "./components/Events";
import AboutUs from "./components/AboutUs";
import ContactUs from "./components/ContactUs";
import { DashBoard } from "./components/admin/DashBoard";
import ViewDepartments from "./components/admin/ViewDepartments";
import ManageEvents from "./components/admin/ManageEvents";
import ManageClassLocations from "./components/admin/ManageClassLocations";
import ManageDepartmentCodes from "./components/admin/ManageDepartmentCodes";
import DashboardDetails from "./components/admin/DashBoardDetails";
import AdminPDFUpload from "./components/admin/AdminPDFUpload";
import AddDepartmentForm from "./components/admin/AddDepartmentForm";
import EditDepartmentForm from "./components/admin/EditDepartmentForm";
import SeatingArrangement from "./components/admin/SeatingArrangement";

// ================= Layout Component =================
const Layout = ({ children }) => {
  const location = useLocation();

  // Hide navbar/footer for all dashboard routes
  const hideLayout = location.pathname.startsWith("/dashboard");

  return (
    <>
      {!hideLayout && <Navbar />}
      <div>{children}</div>
      {!hideLayout && <Footer />}
    </>
  );
};
// ====================================================

function App() {
  return (

    <Router>
      <ScrollToTop /> {/* Scrolls to top on route change */}
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/departments" element={<DepartmentForm />} />
          <Route path="/exams" element={<ExamForm />} />
          <Route path="/events" element={<Events />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/contactus" element={<ContactUs />} />

          {/* Admin Routes with Nesting (Protected) */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashBoard />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardDetails />} />
            <Route path="departments" element={<ViewDepartments />} />
            <Route path="class-locations" element={<ManageClassLocations />} />
            <Route path="dept-codes" element={<ManageDepartmentCodes />} />
            <Route path="manage-events" element={<ManageEvents />} />
            <Route path="seating" element={<SeatingArrangement />} />
            <Route path="pdf-upload" element={<AdminPDFUpload />} />
            <Route path="add-department" element={<AddDepartmentForm />} />
            <Route path="edit-department" element={<EditDepartmentForm />} />
          </Route>

          {/* Legacy / Direct Routes Removal (Moved to nested) */}
        </Routes>
      </Layout>
    </Router>

  );
}

export default App;

import {Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import {useAppContext} from "./context/AppContext";
import Loading from "./components/ui/Loading";
import Onboarding from "./pages/onboarding";
import FoodLog from "./pages/FoodLog";
import Profile from "./pages/Profile";
import Layout from "./pages/layout";
import ActivityLog from "./pages/ActivityLog";

const App = () => {
  const {user, isUserFetched, onboardingCompleted} = useAppContext();
  if(!user)
  {
    return isUserFetched ? <Login/> :  <Loading/>
   }
   if(!onboardingCompleted)
   {
    return <Onboarding />
   }
  return (
   <>
  <Routes>
    <Route path='/' element={<Layout/>}>
      <Route path='/Foodlog' element={<FoodLog/>}/>
       <Route path='/ActvityLog'  element={<ActivityLog/>}/>
      <Route path='/Profile' element={<Profile/>}/>
      </Route>
    </Routes>
   </>
  )
}

export default App
import { Suspense, useState , lazy } from 'react';
import { TabList , Tab } from "./index";
import { Profile } from "./tabPanels";

const Loading = () => {
  return <p>Loading...</p>
}

function delayForDemo(promise) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve()
    }, 2000);
  }).then(() => promise)
}

const LazyDashBoard = lazy(() => delayForDemo(import("./dashboard")))

function App() {
  const [activeTab,setActiveTab] = useState(1);

  const onTabChange = (e,value) => {
    setActiveTab(value);
  } 
  return (
    <>
     <TabList value={activeTab} onChange={onTabChange}>
      <Tab label={"Item one"} value={1}></Tab>
      <Tab label={"Item two"} value={2}></Tab>
      <Tab label={"Item three"} value={3}></Tab>
     </TabList>
     {
      activeTab == 1 ? <Profile /> : null
     }
     {
      activeTab == 2 ? <Suspense fallback={<Loading />}>
            <LazyDashBoard />
         </Suspense> : null
     }
    </>
  )
}

export default App

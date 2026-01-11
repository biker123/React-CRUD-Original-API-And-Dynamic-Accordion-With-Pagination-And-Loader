import './App.css'
import { Posts } from './Components/CRUDApplicationAxios/Posts'
import Accordion from './Components/Accordion/Accordion'
import AppLayout from './Layout/AppLayout'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import PostList from './Components/CRUDTanstackQuery/PostList';

function App() {

  const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Posts />,
      },
      {
        path: "post-list",
        element: <PostList />,
      },
      {
        path: "accordion",
        element: <Accordion />,
      },
    ],
  },
]);
  return (
    <RouterProvider router={router} />
  )
}

export default App;

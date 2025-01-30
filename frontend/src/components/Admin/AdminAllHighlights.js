import React, { Fragment, useEffect } from 'react';
import logo from '../../images/logo.png';
import SearchIcon from '@mui/icons-material/Search';
import {useAlert} from 'react-alert';
import {useSelector , useDispatch} from 'react-redux';
import {DataGrid} from '@material-ui/data-grid';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Loader from '../Loader/Loader';
import { Link } from 'react-router-dom';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { adminAllHighlightsAction , clearErrors , deleteHighlightAction } from '../../actions/highlightActions';
import { DELETE_HIGHLIGHT_RESET } from '../../constants/highlightConstants';
import AdminSidebar from './AdminSidebar';


const AdminAllHighlights = () => {

  const {error:userError,user} = useSelector((state)=>state.loginUser);

  const {error,loading,highlights} = useSelector((state)=>state.allHightlights);

  const {error:deleteError,message,success} = useSelector((state)=>state.createHighlights);


  const history = useNavigate();
  const alert = useAlert();


  const dispatch = useDispatch();

  const deleteSubmitHandler = (id) => {
    dispatch(deleteHighlightAction(id))
  };


  const columns = [
    {
     field:"id",
     headerName:"Activities ID's",
     minWidth:250,
     flex:1
    },
    {
      field:"createdAt",
      headerName:"Created At",
      minWidth:250,
      flex:1
    },
   {
    field:"name",
    headerName:"Creator's Names",
    minWidth:250,
    flex:1
  },
   {
    field:"institute",
    headerName:"Institute Names",
    minWidth:250,
    flex:1
  },
  {
    field:"description",
    headerName:"Activities Descriptions",
    minWidth:430,
    flex:1
  },
  {
    field:"actions",
    headerName:"Actions",
    flex:0.3,
    minWidth:200,
    sortable:false,
    renderCell:(params)=>{
      return (
        <Fragment>
       
          <Link to={`${params.getValue(params.id,"id")}`} >
            <EditIcon/>
          </Link>
          <Button onClick={()=>deleteSubmitHandler(`${params.getValue(params.id,"id")}`)}>
            <DeleteIcon />
          </Button>
        </Fragment>
      )
    }
  }
];

const rows = [];

highlights && highlights.map((less) =>(
  rows.push({
    id: less._id,
    name: `${less.firstName}  ${less.lastName}` ,
    description: less.description,
    institute: less.institute,
    createdAt: String(less.createdAt).substr(0,10),

  })
))


  useEffect(()=>{
    if (userError) {
        alert.error(userError);
        dispatch(clearErrors());
    }
    if (error) {
      alert.error(error);
      dispatch(clearErrors());
    }
    if (deleteError) {
      alert.error(deleteError);
      dispatch(clearErrors());
    }
    if (success) {
      alert.success(message);
      history(`/admin-panel`)
      dispatch({
        type:DELETE_HIGHLIGHT_RESET
      })
    }

    dispatch(adminAllHighlightsAction())
 
  },[userError,alert,dispatch,error,deleteError,history,success,message])
  return ( <Fragment>
    {
      loading ? (<Loader />):(
        
        <Fragment>
        <div className='dashboardMainContainer'>
          
      <div className="bannerContainer">
                <div>
                <img src={logo} alt="logo" />
                </div>     
                <div>
                  <b>{user && user.firstName} {user && user.lastName}</b>
                  <p><SearchIcon/></p>
                </div>     
                  </div>
          <div className="maindashboard">
       
              <div>
                  <AdminSidebar />
              </div>
              <div>
              <div className="productListContainer">
                <h1 id='productListHeading'>All Highlight Activities Data Management</h1>
                <DataGrid
                  rows={rows}
                  columns={columns}
                  pageSize={10}
                  disableSelectionOnClick
                  className='productListTable'
                  autoHeight
                />
              </div>
      
              </div>
          </div>
        </div>
      
      
      
      </Fragment>
      )
    }
  </Fragment>
            )
}
       

export default AdminAllHighlights


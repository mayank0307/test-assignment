import { useNavigate } from "react-router-dom";
import { createClient } from "../../redux/action/user";
import { updateUser } from "../../redux/action/user";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getUser } from "../../redux/action/user";
import { PiCalendar, PiNotepad, PiSealCheck, PiSealQuestion, PiXLight } from "react-icons/pi";
import { Divider, Dialog, DialogContent, DialogTitle, Slide, TextField, DialogActions } from "@mui/material";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="down" ref={ref} {...props} />;
});

const User = ({ open, setOpen, userData = {}, isEdit = false }) => {
  const validateEmail = (email) => /^\S+@\S+\.\S+$/.test(email);
  const validatePhone = (phone) => /^\d{10}$/.test(phone);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  ///////////////////////////////////// VARIABLES ////////////////////////////////////
  //   const { userId } = useParams();

  ///////////////////////////////////// STATES //////////////////////////////////////
  //   const { currentUser: user } = useSelector((state) => state.user);

  ///////////////////////////////////// USE EFFECT ////////////////////////////////////
  //   useEffect(() => {
  // dispatch(getUser(userId));
  //   }, [userId]);

  ///////////////////////////////////// FUNCTION //////////////////////////////////////

  const [formData, setFormData] = React.useState({
    firstName: userData?.firstName || "",
    lastName: userData?.lastName || "",
    username: userData?.username || "",
    phone: userData?.phone || "",
    email: userData?.email || "",
  });
  const [validationErrors, setValidationErrors] = React.useState({});

  React.useEffect(() => {
    if (isEdit && userData) {
      setFormData({
        firstName: userData.firstName || "",
        lastName: userData.lastName || "",
        username: userData.username || "",
        phone: userData.phone || "",
        email: userData.email || "",
      });
    }
  }, [userData, isEdit]);

  const handleClose = () => {
    setOpen(false);
    setValidationErrors({});
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setValidationErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let errors = {};
    errors.firstName = !formData.firstName ? "First name is required" : "";
    errors.lastName = !formData.lastName ? "Last name is required" : "";
    errors.username = !formData.username ? "Username is required" : "";
        errors.phone = !formData.phone
          ? "Phone is required"
          : (!/^\d{10}$/.test(formData.phone)
              ? "Phone must be exactly 10 digits"
              : "");
        errors.email = formData.email && !/^\S+@\S+\.\S+$/.test(formData.email)
          ? "Email must be in format abc@xyz.com"
          : "";
    setValidationErrors(errors);
    const hasError = Object.values(errors).some((msg) => msg);
    if (hasError) return;
  dispatch(updateUser(userData._id, formData, 'client'));
    setOpen(false);
  };

  return (
    <div>
      <Dialog
        open={open}
        TransitionComponent={Transition}
        keepMounted
        onClose={handleClose}
        fullWidth="sm"
        maxWidth="sm"
        aria-describedby="alert-dialog-slide-description">
        <DialogTitle className="flex items-center justify-between">
          <div className="text-sky-400 font-primary">{isEdit ? "Edit Client" : "Add Client"}</div>
          <div className="cursor-pointer" onClick={handleClose}>
            <PiXLight className="text-[25px]" />
          </div>
        </DialogTitle>
        <DialogContent>
          {(isEdit || (!isEdit && open)) && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                let errors = {};
                errors.firstName = !formData.firstName ? "First name is required" : "";
                errors.lastName = !formData.lastName ? "Last name is required" : "";
                errors.username = !formData.username ? "Username is required" : "";
                errors.phone = !formData.phone
                  ? "Phone is required"
                  : (!validatePhone(formData.phone)
                      ? "Phone must be exactly 10 digits"
                      : "");
                errors.email = formData.email && !validateEmail(formData.email)
                  ? "Email must be in format abc@xyz.com"
                  : "";
                setValidationErrors(errors);
                const hasError = Object.values(errors).some((msg) => msg);
                if (hasError) return;
                if (isEdit) {
                  dispatch(updateUser(userData._id, formData, 'client'));
                  setOpen(false);
                } else {
                  dispatch(createClient(formData, navigate));
                  setFormData({ firstName: '', lastName: '', username: '', phone: '', email: '' });
                  setOpen(false);
                }
              }}
              className="flex flex-col gap-2 p-3 text-gray-500 font-primary">
              <div className="text-xl flex justify-start items-center gap-2 font-normal">
                <PiNotepad size={23} />
                <span>{isEdit ? "Edit Client Details" : "Add Client Details"}</span>
              </div>
              <Divider />
              <table className="mt-4">
                <tbody>
                  <tr>
                    <td className="pb-4 text-lg">First Name</td>
                    <td className="pb-4">
                      <TextField
                        size="small"
                        fullWidth
                        value={formData.firstName}
                        onChange={(e) => handleChange('firstName', e.target.value)}
                      />
                      {validationErrors.firstName && (
                        <div style={{ color: 'red', fontSize: '0.85em' }}>{validationErrors.firstName}</div>
                      )}
                    </td>
                  </tr>
                  <tr>
                    <td className="pb-4 text-lg">Last Name</td>
                    <td className="pb-4">
                      <TextField
                        size="small"
                        fullWidth
                        value={formData.lastName}
                        onChange={(e) => handleChange('lastName', e.target.value)}
                      />
                      {validationErrors.lastName && (
                        <div style={{ color: 'red', fontSize: '0.85em' }}>{validationErrors.lastName}</div>
                      )}
                    </td>
                  </tr>
                  <tr>
                    <td className="pb-4 text-lg">Username</td>
                    <td className="pb-4">
                      <TextField
                        size="small"
                        fullWidth
                        value={formData.username}
                        onChange={(e) => handleChange('username', e.target.value)}
                      />
                      {validationErrors.username && (
                        <div style={{ color: 'red', fontSize: '0.85em' }}>{validationErrors.username}</div>
                      )}
                    </td>
                  </tr>
                  <tr>
                    <td className="pb-4 text-lg">Email</td>
                    <td className="pb-4">
                      <TextField
                        size="small"
                        fullWidth
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                      />
                      {validationErrors.email && (
                        <div style={{ color: 'red', fontSize: '0.85em' }}>{validationErrors.email}</div>
                      )}
                    </td>
                  </tr>
                  <tr>
                    <td className="pb-4 text-lg">Phone</td>
                    <td className="pb-4">
                      <TextField
                        size="small"
                        fullWidth
                        value={formData.phone}
                        onChange={(e) => {
                          let val = e.target.value.replace(/[^\d]/g, "");
                          if (val.length > 10) val = val.slice(0, 10);
                          handleChange('phone', val);
                        }}
                      />
                      {validationErrors.phone && (
                        <div style={{ color: 'red', fontSize: '0.85em' }}>{validationErrors.phone}</div>
                      )}
                    </td>
                  </tr>
                </tbody>
              </table>
              <DialogActions>
                <button
                  onClick={handleClose}
                  type="button"
                  className="bg-[#d7d7d7] px-4 py-2 rounded-lg text-gray-500 mt-4 hover:text-white hover:bg-[#6c757d] border-[2px] border-[#efeeee] hover:border-[#d7d7d7] font-thin transition-all">
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-primary-red px-4 py-2 rounded-lg text-white mt-4 hover:bg-red-400 font-thin">
                  {isEdit ? "Save" : "Add"}
                </button>
              </DialogActions>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
    // <div className="w-full h-full flex justify-center items-center gap-[40px] rounded-[4px] " >

    //     <div className="flex gap-[1rem] w-[80%] in-h-[60vh] h-auto bg-white shadow-box p-[12px] rounded-[4px] ">
    //         <div className="flex flex-col gap-[8px] flex-[1] ">

    //             <div className="flex flex-col justify-center items-center w-full ">
    //                 <img src={user?.image} alt="avatar" className='w-[8rem] h-[8rem] rounded-full object-cover ' />
    //                 <span className='text-[20px] text-gray-900 capitalize font-medium ' >{user?.username}</span>
    //             </div>

    //             <div className="flex flex-col gap-[12px] ">
    //                 <div className="flex items-center gap-[8px] ">
    //                     <span className='text-[14px] text-gray-900 ' >Client Name:</span>
    //                     <span className='text-gray-500 text-[16px] capitalize' >{user?.firstName + ' ' + user?.lastName}</span>
    //                 </div>
    //                 <div className="flex items-center gap-[8px] ">
    //                     <span className='text-[14px] text-gray-900 ' >Gender:</span>
    //                     <span className='text-[10px] bg-green-900 text-white rounded-[10px] px-[4px] py-[1px] w-fit capitalize' >{user?.gender}</span>
    //                 </div>
    //                 <div className="flex items-center gap-[8px] ">
    //                     <span className='text-[14px] text-gray-900 ' >Martial Status:</span>
    //                     <span className='text-[10px] bg-violet-900 text-white rounded-[10px] px-[4px] py-[1px] w-fit capitalize' >{user?.martialStatus}</span>
    //                 </div>
    //             </div>

    //         </div>

    //         <div className="flex flex-col gap-[8px] flex-[1] ">

    //             <div className="flex justify-center items-center h-[40px] rounded-[4px] w-full bg-gray-200 text-black font-[400] ">
    //                 <h3 className=' ' >Contact Details</h3>
    //             </div>
    //             <div className="flex flex-col gap-[12px] ">
    //                 <div className="flex flex-col">
    //                     <span className='text-[14px] text-gray-900 ' >Email:</span>
    //                     <span className='text-gray-500 text-[16px] ' >{user?.email}</span>
    //                 </div>
    //                 <div className="flex flex-col">
    //                     <span className='text-[14px] text-gray-900 ' >Phone:</span>
    //                     <span className='text-gray-500 text-[16px] ' >{user?.phone}</span>
    //                 </div>
    //                 <div className="flex flex-col">
    //                     <span className='text-[14px] text-gray-900 ' >Official Number:</span>
    //                     <span className='text-gray-500 text-[16px] ' >{user?.officialNumber}</span>
    //                 </div>
    //                 <div className="flex flex-col">
    //                     <span className='text-[14px] text-gray-900 ' >CNIC:</span>
    //                     <span className='text-gray-500 text-[16px] ' >{user?.CNIC}</span>
    //                 </div>
    //             </div>

    //         </div>

    //         <div className="flex flex-col gap-[8px] flex-[1] ">

    //             <div className="flex justify-center items-center h-[40px] rounded-[4px] w-full bg-gray-200 text-black font-[400] ">
    //                 <h3 className=' ' >Company Details</h3>
    //             </div>
    //             <div className="flex flex-col gap-[12px] ">
    //                 <div className="flex flex-col">
    //                     <span className='text-[14px] text-gray-900 ' >Branch:</span>
    //                     <span className='text-gray-500 text-[16px] capitalize' >{user?.branch}</span>
    //                 </div>
    //                 <div className="flex flex-col">
    //                     <span className='text-[14px] text-gray-900 ' >Salary Type:</span>
    //                     <span className='text-gray-500 text-[16px] capitalize' >{user?.salaryType}</span>
    //                 </div>
    //                 <div className="flex flex-col">
    //                     <span className='text-[14px] text-gray-900 ' >Account Status:</span>
    //                     <span className='text-[10px] bg-green-900 text-white rounded-[10px] px-[4px] py-[1px] w-fit capitalize ' >{user?.activeStatus ? 'Active' : 'Inactive'}</span>
    //                 </div>
    //                 <div className="flex flex-col">
    //                     <span className='text-[14px] text-gray-900 ' >Password:</span>
    //                     {/* <span className='text-gray-500 text-[16px] ' >{user?.password}</span> */}
    //                 </div>
    //             </div>

    //         </div>
    //     </div>

    // </div>
  );
};

export default User;

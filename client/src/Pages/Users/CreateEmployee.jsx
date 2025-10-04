import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createEmployee } from "../../redux/action/user";
import { useNavigate } from "react-router-dom";
import Topbar from "./Topbar";
import {
  Divider,
  Dialog,
  DialogContent,
  DialogTitle,
  Slide,
  DialogActions,
  TextField,
  FormGroup,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import { PiNotepad, PiXLight } from "react-icons/pi";
import { CFormSelect } from "@coreui/react";
import { pakistanCities } from "../../constant";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="down" ref={ref} {...props} />;
});

const CreateUser = ({ open, setOpen, scroll }) => {
  //////////////////////////////////////// VARIABLES /////////////////////////////////////
  const { isFetching } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const initialEmployeeState = {
    firstName: "",
    lastName: "",
    username: "",
    password: "",
    phone: "",
    email: "",
  }

  //////////////////////////////////////// STATES /////////////////////////////////////
  const [employeeData, setEmployeeData] = useState(initialEmployeeState);
  const [errors, setErrors] = useState({});

  //////////////////////////////////////// USE EFFECTS /////////////////////////////////////

  //////////////////////////////////////// FUNCTIONS /////////////////////////////////////
  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{10,15}$/; // Allows 10-15 digits

    // Required field validations
    if (!employeeData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!employeeData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!employeeData.username.trim()) newErrors.username = 'Username is required';
    if (!employeeData.password) newErrors.password = 'Password is required';
    
    // Email validation (if provided)
    if (employeeData.email) {
      if (!emailRegex.test(employeeData.email)) {
        if (!employeeData.email.includes('@')) {
          newErrors.email = 'Email must contain @ symbol';
        } else if (!employeeData.email.includes('.')) {
          newErrors.email = 'Email must contain a domain (e.g., example.com)';
        } else if (employeeData.email.endsWith('.')) {
          newErrors.email = 'Email cannot end with a dot';
        } else if (employeeData.email.includes('..')) {
          newErrors.email = 'Email cannot contain consecutive dots';
        } else if (employeeData.email.includes('@.') || employeeData.email.includes('.@')) {
          newErrors.email = 'Invalid email format';
        } else {
          newErrors.email = 'Please enter a valid email address (e.g., user@example.com)';
        }
      }
    }
    
    // Phone validation
    if (!employeeData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(employeeData.phone)) {
      newErrors.phone = 'Please enter a valid phone number (10-15 digits)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      dispatch(createEmployee(employeeData, setOpen));
      setEmployeeData(initialEmployeeState);
      setErrors({});
    }
  };

  const handleChange = (field, value) => {
    setEmployeeData((prevFilters) => ({ ...prevFilters, [field]: value, }));
  };

  const handleClose = () => {
    setOpen(false);
    setEmployeeData(initialEmployeeState)
  };

  return (
    <div>
      <Dialog
        scroll={scroll}
        open={open}
        TransitionComponent={Transition}
        keepMounted
        onClose={handleClose}
        fullWidth="sm"
        maxWidth="sm"
        aria-describedby="alert-dialog-slide-description">
        <DialogTitle className="flex items-center justify-between">
          <div className="text-sky-400 font-primary">Add New Employee</div>
          <div className="cursor-pointer" onClick={handleClose}>
            <PiXLight className="text-[25px]" />
          </div>
        </DialogTitle>
        <DialogContent>
          <div className="flex flex-col gap-2 p-3 text-gray-500 font-primary">
            <div className="text-xl flex justify-start items-center gap-2 font-normal">
              <PiNotepad size={23} />
              <span>Employee Detials</span>
            </div>
            <Divider />
            <table className="mt-4">
              <tr>
                <td className="pb-4 text-lg">First Name </td>
                <td className="pb-4">
                  <div className="flex flex-col">
                    <TextField
                      size="small"
                      fullWidth
                      value={employeeData.firstName}
                      onChange={(e) => {
                        handleChange('firstName', e.target.value);
                        // Clear error when user starts typing
                        if (errors.firstName) {
                          setErrors(prev => ({ ...prev, firstName: '' }));
                        }
                      }}
                      error={!!errors.firstName}
                    />
                    {errors.firstName && (
                      <span className="text-red-500 text-sm mt-1">{errors.firstName}</span>
                    )}
                  </div>
                </td>
              </tr>
              <tr>
                <td className="pb-4 text-lg">Last Name </td>
                <td className="pb-4">
                  <div className="flex flex-col">
                    <TextField
                      size="small"
                      fullWidth
                      value={employeeData.lastName}
                      onChange={(e) => {
                        handleChange('lastName', e.target.value);
                        if (errors.lastName) {
                          setErrors(prev => ({ ...prev, lastName: '' }));
                        }
                      }}
                      error={!!errors.lastName}
                    />
                    {errors.lastName && (
                      <span className="text-red-500 text-sm mt-1">{errors.lastName}</span>
                    )}
                  </div>
                </td>
              </tr>
              <tr>
                <td className="pb-4 text-lg">User Name </td>
                <td className="pb-4">
                  <div className="flex flex-col">
                    <TextField
                      size="small"
                      fullWidth
                      value={employeeData.username}
                      onChange={(e) => {
                        handleChange('username', e.target.value);
                        if (errors.username) {
                          setErrors(prev => ({ ...prev, username: '' }));
                        }
                      }}
                      error={!!errors.username}
                    />
                    {errors.username && (
                      <span className="text-red-500 text-sm mt-1">{errors.username}</span>
                    )}
                  </div>
                </td>
              </tr>
              <tr>
                <td className="pb-4 text-lg">Email </td>
                <td className="pb-4">
                  <div className="flex flex-col">
                    <TextField
                      size="small"
                      fullWidth
                      placeholder="e.g., user@example.com"
                      value={employeeData.email}
                      onChange={(e) => {
                        const value = e.target.value;
                        handleChange('email', value);
                        
                        // Clear previous error
                        if (errors.email) {
                          setErrors(prev => ({ ...prev, email: '' }));
                        }
                        
                        // Only validate if there's a value
                        if (value) {
                          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                          if (!value.includes('@')) {
                            setErrors(prev => ({ ...prev, email: 'Email must contain @ symbol' }));
                          } else if (!value.includes('.')) {
                            setErrors(prev => ({ ...prev, email: 'Email must contain a domain (e.g., example.com)' }));
                          } else if (value.endsWith('.')) {
                            setErrors(prev => ({ ...prev, email: 'Email cannot end with a dot' }));
                          } else if (value.includes('..')) {
                            setErrors(prev => ({ ...prev, email: 'Email cannot contain consecutive dots' }));
                          } else if (value.includes('@.') || value.includes('.@')) {
                            setErrors(prev => ({ ...prev, email: 'Invalid email format' }));
                          } else if (!emailRegex.test(value)) {
                            setErrors(prev => ({ ...prev, email: 'Please enter a valid email address (e.g., user@example.com)' }));
                          }
                        }
                      }}
                      error={!!errors.email}
                    />
                    {errors.email && (
                      <span className="text-red-500 text-sm mt-1">{errors.email}</span>
                    )}
                  </div>
                </td>
              </tr>
              <tr>
                <td className="flex items-start pt-2 text-lg">Password </td>
                <td className="pb-4">
                  <div className="flex flex-col">
                    <TextField
                      type="password"
                      size="small"
                      fullWidth
                      value={employeeData.password}
                      onChange={(e) => {
                        handleChange('password', e.target.value);
                        if (errors.password) {
                          setErrors(prev => ({ ...prev, password: '' }));
                        }
                      }}
                      error={!!errors.password}
                    />
                    {errors.password && (
                      <span className="text-red-500 text-sm mt-1">{errors.password}</span>
                    )}
                  </div>
                </td>
              </tr>
              <tr>
                <td className="flex items-start pt-2 text-lg">Phone </td>
                <td className="pb-4">
                  <div className="flex flex-col">
                    <TextField
                      type="tel"
                      size="small"
                      fullWidth
                      placeholder="e.g., 1234567890"
                      value={employeeData.phone}
                      inputProps={{
                        maxLength: 15,
                        pattern: '\\d*'
                      }}
                      onChange={(e) => {
                        // Only allow numbers and limit length
                        const value = e.target.value.replace(/\D/g, '').slice(0, 15);
                        handleChange('phone', value);
                        if (errors.phone) {
                          setErrors(prev => ({ ...prev, phone: '' }));
                        }
                      }}
                      error={!!errors.phone}
                    />
                    {errors.phone && (
                      <span className="text-red-500 text-sm mt-1">{errors.phone}</span>
                    )}
                  </div>
                </td>
              </tr>
            </table>
          </div>
        </DialogContent>
        <DialogActions>
          <button
            onClick={handleClose}
            variant="contained"
            type="reset"
            className="bg-[#d7d7d7] px-4 py-2 rounded-lg text-gray-500 mt-4 hover:text-white hover:bg-[#6c757d] border-[2px] border-[#efeeee] hover:border-[#d7d7d7] font-thin transition-all">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            variant="contained"
            className="bg-primary-red px-4 py-2 rounded-lg text-white mt-4 hover:bg-red-400 font-thin">
            {isFetching ? 'Submitting...' : 'Submit'}
          </button>
        </DialogActions>
      </Dialog>
    </div>

  );
};

export default CreateUser;

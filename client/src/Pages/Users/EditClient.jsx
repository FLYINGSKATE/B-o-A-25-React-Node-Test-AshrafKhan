import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateUser } from "../../redux/action/user";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  Slide,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";
import { PiNotepad, PiXLight } from "react-icons/pi";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="down" ref={ref} {...props} />;
});

const EditClient = ({ open, setOpen, client, onClientUpdated }) => {
  //////////////////////////////////////// VARIABLES /////////////////////////////////////
  const { isFetching } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [clientData, setClientData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    phone: "",
  });
  const [errors, setErrors] = useState({});

  // Update form data when client prop changes
  useEffect(() => {
    if (client) {
      setClientData({
        firstName: client.firstName || "",
        lastName: client.lastName || "",
        username: client.username || "",
        email: client.email || "",
        phone: client.phone || "",
      });
    }
  }, [client]);

  //////////////////////////////////////// FUNCTIONS /////////////////////////////////////
  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{10,15}$/; // Allows 10-15 digits

    // Required field validations
    if (!clientData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!clientData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!clientData.username.trim()) newErrors.username = 'Username is required';
    
    // Email validation (if provided)
    if (clientData.email && !emailRegex.test(clientData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Phone validation
    if (!clientData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(clientData.phone)) {
      newErrors.phone = 'Please enter a valid phone number (10-15 digits)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm() && client?._id) {
      const updatedData = {
        ...clientData,
        role: 'client' // Ensure role remains 'client'
      };
      
      dispatch(updateUser(client._id, updatedData, 'client', () => {
        setOpen(false);
        if (onClientUpdated) {
          onClientUpdated();
        }
      }));
    }
  };

  const handleChange = (field, value) => {
    setClientData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleClose = () => {
    setOpen(false);
    setErrors({});
  };

  return (
    <Dialog
      open={open}
      TransitionComponent={Transition}
      keepMounted
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle className="flex items-center justify-between">
        <div className="text-sky-400 font-primary">Edit Client</div>
        <div className="cursor-pointer" onClick={handleClose}>
          <PiXLight className="text-[25px]" />
        </div>
      </DialogTitle>
      <DialogContent>
        <div className="flex flex-col gap-2 p-3 text-gray-500 font-primary">
          <div className="text-xl flex justify-start items-center gap-2 font-normal">
            <PiNotepad size={23} />
            <span>Client Details</span>
          </div>
          <hr className="border-gray-200" />
          <table className="mt-4">
            <tbody>
              <tr>
                <td className="pb-4 text-lg">First Name</td>
                <td className="pb-4">
                  <div className="flex flex-col">
                    <TextField
                      size="small"
                      fullWidth
                      value={clientData.firstName}
                      onChange={(e) => handleChange('firstName', e.target.value)}
                      error={!!errors.firstName}
                    />
                    {errors.firstName && (
                      <span className="text-red-500 text-sm mt-1">{errors.firstName}</span>
                    )}
                  </div>
                </td>
              </tr>
              <tr>
                <td className="pb-4 text-lg">Last Name</td>
                <td className="pb-4">
                  <div className="flex flex-col">
                    <TextField
                      size="small"
                      fullWidth
                      value={clientData.lastName}
                      onChange={(e) => handleChange('lastName', e.target.value)}
                      error={!!errors.lastName}
                    />
                    {errors.lastName && (
                      <span className="text-red-500 text-sm mt-1">{errors.lastName}</span>
                    )}
                  </div>
                </td>
              </tr>
              <tr>
                <td className="pb-4 text-lg">Username</td>
                <td className="pb-4">
                  <div className="flex flex-col">
                    <TextField
                      size="small"
                      fullWidth
                      value={clientData.username}
                      onChange={(e) => handleChange('username', e.target.value)}
                      error={!!errors.username}
                    />
                    {errors.username && (
                      <span className="text-red-500 text-sm mt-1">{errors.username}</span>
                    )}
                  </div>
                </td>
              </tr>
              <tr>
                <td className="pb-4 text-lg">Email</td>
                <td className="pb-4">
                  <div className="flex flex-col">
                    <TextField
                      size="small"
                      fullWidth
                      type="email"
                      value={clientData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      error={!!errors.email}
                    />
                    {errors.email && (
                      <span className="text-red-500 text-sm mt-1">{errors.email}</span>
                    )}
                  </div>
                </td>
              </tr>
              <tr>
                <td className="pb-4 text-lg">Phone</td>
                <td className="pb-4">
                  <div className="flex flex-col">
                    <TextField
                      size="small"
                      fullWidth
                      type="tel"
                      value={clientData.phone}
                      onChange={(e) => {
                        // Only allow numbers and limit length
                        const value = e.target.value.replace(/\D/g, '').slice(0, 15);
                        handleChange('phone', value);
                      }}
                      error={!!errors.phone}
                    />
                    {errors.phone && (
                      <span className="text-red-500 text-sm mt-1">{errors.phone}</span>
                    )}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </DialogContent>
      <DialogActions className="p-4">
        <Button
          onClick={handleClose}
          variant="outlined"
          className="border-gray-300 text-gray-600 hover:bg-gray-50"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          className="bg-[#20aee3] hover:bg-[#1a8fc7] text-white"
          disabled={isFetching}
        >
          {isFetching ? 'Updating...' : 'Update Client'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditClient;

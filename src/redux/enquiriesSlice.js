import { createSlice } from "@reduxjs/toolkit";

export const ENQUIRY_STATUSES = ["REQUESTED", "CONFIRMED", "COMPLETED", "CANCELLED"];

// REQUESTED and CONFIRMED enquiries are still in progress.
export function isOpenEnquiry(enquiry) {
  return enquiry.status === "REQUESTED" || enquiry.status === "CONFIRMED";
}

export function getReceivedEnquiries(enquiries, user) {
  if (user?.role === "admin") return enquiries;
  if (user?.role === "seller") {
    return enquiries.filter((enquiry) => enquiry.sellerEmail === user.email);
  }
  return [];
}

export function getMyEnquiries(enquiries, user) {
  if (!user) return [];
  return enquiries.filter((enquiry) => enquiry.buyerEmail === user.email);
}

const enquiriesSlice = createSlice({
  name: "enquiries",
  initialState: [],
  reducers: {
    enquiryRequested(state, action) {
      const enquiry = action.payload;
      if (!enquiry.buyerEmail || enquiry.buyerEmail === enquiry.sellerEmail) return;
      const existingRequest = state.some(
        (item) => item.carId === enquiry.carId &&
          item.buyerEmail === enquiry.buyerEmail &&
          isOpenEnquiry(item),
      );
      if (!existingRequest) state.push(enquiry);
    },
    enquiryStatusChanged(state, action) {
      const { id, status, user } = action.payload;
      if (!ENQUIRY_STATUSES.includes(status)) return;
      const enquiry = getReceivedEnquiries(state, user).find((item) => item.id === id);
      if (enquiry) enquiry.status = status;
    },
  },
});

export const { enquiryRequested, enquiryStatusChanged } = enquiriesSlice.actions;
export default enquiriesSlice.reducer;

export const endPoints = {
  auth: {
    login: () => "/login",
  },
  users: {
    register: () => "/register",
    getUserList: () => "/all",
    getUserProfile: (id: string) => `/profile/${id}`,
  },
  feedback: {
    getAllFeedbacks: () => "/feedback/all",
    getFeedbackDetails: (identityId: string) => `/feedback/${identityId}`,
    updateStatus: (id: string) => `/feedback/admin/status/${id}`,
    createFeedbacksComments: (identityId: string) =>
      `/feedback/${identityId}/comments`,
    getFeedbackComments: (identityId: string) =>
      `/feedback/${identityId}/comments?page=1&limit=10&sortOrder=desc`,
  },
};

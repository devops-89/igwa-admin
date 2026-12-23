export const endPoints = {
  auth: {
    login: () => "/login",
  },
  users: {
    register: () => "/register",
    getUserList: () => "/all",
    getUserProfile: (id: string) => `/profile/${id}`,
    getMyDetails:()=>`/profile`
  },
  feedback: {
    getAllFeedbacks: () => "/feedback/all",
    getFeedbackDetails: (identityId: string) => `/feedback/${identityId}`,
    updateStatus: (id: string) => `/feedback/admin/status/${id}`,
    createFeedbacksComments: (identityId: string) =>
      `/feedback/${identityId}/comments`,
    getFeedbackComments: (
      identityId: string,
      parentCommentIdentityId?: string,
    ) =>
      `/feedback/${identityId}/comments?page=1&limit=10&sortOrder=desc${
        parentCommentIdentityId
          ? `&parentCommentIdentityId=${encodeURIComponent(parentCommentIdentityId)}`
          : ""
      }`,
  },
  userChat: {
    getChatList: (userId: string, _cursor: string | number, limit: number) =>
      `/user/${userId}/conversations?limit=${limit}`,
    getChatDetails: (userId: string, conversationId: string) =>
      `/user/${userId}/conversations/${conversationId}/messages`,
  },
};

// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import customFetch from '../utils/custom'
import type {
  ErrorType,
  Jobs,
  UserAuthTokenPayload,
  UserSignUp,
} from '../types/jobs'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

interface ErrorResponse {
  response: {
    data: {
      msg: string
    }
  }
}

export const useAuth = (
  path: string
): {
  isLoading: boolean
  isError: boolean
  error: ErrorType | null
  data: {
    authenticated: boolean
    user?: UserAuthTokenPayload
  }
} => {
  const { isLoading, data, isError, error } = useQuery({
    queryKey: ['auth'],
    queryFn: async () => {
      const { data } = await customFetch.get(path)
      return data
    },
  })
  return {
    isLoading,
    error,
    isError,
    // @ts-expect-error need to fix later
    data: data ?? {
      authenticated: false,
      user: {},
    },
  }
}

export const useFetchTasks = (
  path: string
): {
  isLoading: boolean
  isError: boolean
  error: ErrorType | null
  data: Jobs[]
} => {
  const { isLoading, data, isError, error } = useQuery({
    queryKey: ['job'],
    queryFn: async () => {
      const { data } = await customFetch.get(path)
      return data
    },
  })
  return { isLoading, isError, data: Array.isArray(data) ? data : [], error }
}

export const useUserRegistration = (url: string) => {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const {
    mutate: userRegistration,
    isSuccess,
    isError,
    error,
    data,
  } = useMutation({
    mutationFn: (userSignUpDetails: UserSignUp) =>
      Promise.resolve(
        customFetch.post(url, userSignUpDetails)
      ).then((res) => res),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['job'] })
      navigate('/applicant/dashboard')
    },
    onError: (error: ErrorResponse) => {
      toast.error(error.response.data.msg)
    },
  })
  return {
    userRegistration,
    isSuccess,
    isError,
    error,
    data,
  }
}

// export const useEditTask = () => {
//   const queryClient = useQueryClient();

//   const { mutate: editTask } = useMutation({
//     mutationFn: ({ taskId, isDone }) => {
//       return customFetch.patch(`/${taskId}`, { isDone });
//     },
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['tasks'] });
//     },
//   });
//   return { editTask };
// };

// export const useDeleteTask = () => {
//   const queryClient = useQueryClient();

//   const { mutate: deleteTask, isLoading: deleteTaskLoading } = useMutation({
//     mutationFn: ({taskId}) => {
//       return customFetch.delete(`/${taskId}`);
//     },
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['tasks'] });
//     },
//   });
//   return { deleteTask, deleteTaskLoading };
// };

import {
  deleteCalendarsRule,
  patchCalendars,
  postCalendars,
  postCalendarsRules,
  putCalendars,
  putCalendarsRules,
} from "@/api/calendars";
import { myCalendarsQuery } from "@/queries/calendarsQueries";
import {
  PostCalendarRequest,
  PostCalendarRuleRequest,
  PutCalendarRequest,
  PutCalendarRuleRequest,
} from "@/types/calendars.types";
import { handleApiError } from "@/utils/apiErrorHandler";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

export const useCalendar = () => {
  const queryClient = useQueryClient();

  const {
    data: myCalendars,
    isPending,
    error,
  } = useQuery({
    ...myCalendarsQuery(),
  });

  useEffect(() => {
    if (error) {
      handleApiError(error);
    }
  }, [error]);

  const createCalendarMutation = useMutation({
    mutationFn: (request: PostCalendarRequest) => postCalendars(request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myCalendars"] });
    },
    onError: handleApiError,
  });

  const createRuleMutation = useMutation({
    mutationFn: ({
      calendarId,
      request,
    }: {
      calendarId: string;
      request: PostCalendarRuleRequest;
    }) => postCalendarsRules(calendarId, request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myCalendars"] });
    },
    onError: handleApiError,
  });

  const updateRuleMutation = useMutation({
    mutationFn: ({
      calendarId,
      ruleId,
      request,
    }: {
      calendarId: string;
      ruleId: string;
      request: PutCalendarRuleRequest;
    }) => putCalendarsRules(calendarId, ruleId, request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myCalendars"] });
    },
    onError: handleApiError,
  });

  const patchCalendarMutation = useMutation({
    mutationFn: (calendarId: string) => patchCalendars(calendarId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myCalendars"] });
    },
    onError: handleApiError,
  });

  const putCalendarMutation = useMutation({
    mutationFn: ({
      calendarId,
      request,
    }: {
      calendarId: string;
      request: PutCalendarRequest;
    }) => putCalendars(calendarId, request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myCalendars"] });
    },
    onError: handleApiError,
  });

  const deleteRuleMutation = useMutation({
    mutationFn: ({
      calendarId,
      ruleId,
    }: {
      calendarId: string;
      ruleId: string;
    }) => deleteCalendarsRule(calendarId, ruleId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myCalendars"] });
    },
    onError: handleApiError,
  });

  return {
    myCalendars,
    isPending,
    postCalendar: createCalendarMutation.mutateAsync,
    postCalendarRule: createRuleMutation.mutateAsync,
    putCalendarRule: updateRuleMutation.mutateAsync,
    toggleCalendar: patchCalendarMutation.mutateAsync,
    putCalendar: putCalendarMutation.mutateAsync,
    deleteCalendarRule: deleteRuleMutation.mutateAsync,
  };
};

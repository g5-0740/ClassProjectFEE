
import { create } from "zustand";
import { toast } from "react-toastify";
import { supabase } from "./supabaseClient";

export const useStudentStore = create((set) => ({
  students: [],
  user: null,
  isLoading: false,

  signUp: async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) throw error;

      set({ user: data.user });
      toast.success("Account created successfully!");
    } catch (err) {
      toast.error(err.message || "Sign up failed");
    }
  },

  signIn: async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      set({ user: data.user });
      toast.success("Signed in successfully!");
    } catch (err) {
      toast.error(err.message || "Sign in failed");
    }
  },

  signOut: async () => {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      set({ user: null, students: [] });
      toast.success("Signed out successfully!");
    } catch (err) {
      toast.error(err.message || "Sign out failed");
    }
  },

  getRecords: async () => {
    try {
      set({ isLoading: true });

      const { data, error } = await supabase
        .from("students")
        .select("*")
        .order("id", { ascending: true });

      if (error) throw error;

      set({ students: data });
    } catch (err) {
      toast.error(err.message || "Unable to fetch records");
    } finally {
      set({ isLoading: false });
    }
  },

  addRecord: async (newRecord) => {
    try {
      set({ isLoading: true });

      const { data, error } = await supabase
        .from("students")
        .insert([newRecord])
        .select();

      if (error) throw error;

      set((store) => ({
        students: [...store.students, ...data],
      }));

      toast.success("Student added successfully!");
    } catch (err) {
      toast.error(err.message || "Unable to add student");
      throw err;
    } finally {
      set({ isLoading: false });
    }
  },

  updateRecord: async (id, updateData) => {
    try {
      set({ isLoading: true });

      const { data, error } = await supabase
        .from("students")
        .update(updateData)
        .eq("id", id)
        .select();

      if (error) throw error;

      if (!data || data.length === 0) {
        throw new Error("Student record not found");
      }

      set((store) => ({
        students: store.students.map((student) =>
          String(student.id) === String(id) ? data[0] : student
        ),
      }));

      toast.success("Student record updated successfully!");
    } catch (err) {
      toast.error(err.message || "Unable to update record");
      throw err;
    } finally {
      set({ isLoading: false });
    }
  },

  deleteRecord: async (id) => {
    try {
      set({ isLoading: true });

      const { error } = await supabase
        .from("students")
        .delete()
        .eq("id", id);

      if (error) throw error;

      set((store) => ({
        students: store.students.filter(
          (student) => String(student.id) !== String(id)
        ),
      }));

      toast.success("Record deleted successfully!");
    } catch (err) {
      toast.error(err.message || "Unable to delete record");
    } finally {
      set({ isLoading: false });
    }
  },
}));

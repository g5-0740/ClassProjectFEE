import { create } from 'zustand';
import { toast } from 'react-toastify';
import { supabase } from './supabaseClient';

export const useStudentStore = create((set) => ({
    students: [],

    user: null,

    signUp: async (email, password) => {
        try {
            const { data, error } = await supabase.auth.signUp({
                email,
                password
            });

            if (error) throw error;

            set({ user: data.user });

            toast.success(
                "Account created! Check your email if confirmation is enabled."
            );

        } catch (err) {
            toast.error(err.message || "sign up failed");
        }
    },

    signIn: async (email, password) => {
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password
            });

            if (error) throw error;

            set({ user: data.user });

            toast.success("Signed In successfully.");

        } catch (err) {
            toast.error(err.message || "sign in failed");
        }
    },

    signOut: async () => {
        try {
            const { error } = await supabase.auth.signOut();

            if (error) throw error;

            set({ user: null, students: [] });

            toast.success("Signed out!");

        } catch (err) {
            toast.error(err.message || "sign out failed");
        }
    },

    getRecords: async () => {
        try {
            const { data, error } = await supabase
                .from("students")
                .select("*")
                .order("id", { ascending: true });

            if (error) throw error;

            set({ students: data });

        } catch (err) {
            toast.error(err.message || "action failed");
        }
    },

    // ADD STUDENT RECORD
    addRecord: async (newRecord) => {
        try {
            const { data, error } = await supabase
                .from("students")
                .insert([newRecord])
                .select();

            if (error) throw error;

            set((store) => ({
                students: [...store.students, ...data]
            }));

            toast.success("Student added successfully!");

        } catch (err) {
            toast.error(err.message || "action failed");
            throw err;
        }
    },

    updateRecord: async (id, updateData) => {
        try {
            const { data, error } = await supabase
                .from("students")
                .update(updateData)
                .eq("id", id)
                .select();

            if (error) throw error;

            set((store) => ({
                students: store.students.map((student) =>
                    student.id === id ? data[0] : student
                )
            }));

            toast.success("Student records updated!");

        } catch (err) {
            toast.error(err.message || "action failed");
        }
    },

    deleteRecord: async (id) => {
        try {
            const { error } = await supabase
                .from("students")
                .delete()
                .eq("id", id);

            if (error) throw error;

            set((store) => ({
                students: store.students.filter(
                    (student) => student.id !== id
                )
            }));

            toast.success("Record deleted successfully");

        } catch (err) {
            toast.error(err.message || "Action failed");
        }
    }
}));

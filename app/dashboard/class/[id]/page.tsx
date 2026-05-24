"use client";

import Link from "next/link";

import {
  useParams,
  useRouter,
} from "next/navigation";

import {
  useEffect,
  useState,
} from "react";

import {
  ArrowLeft,
  UserPlus,
  ClipboardCheck,
  FileText,
  Pencil,
  Trash2,
  GraduationCap,
  Phone,
  BadgeCheck,
  Sparkles,
} from "lucide-react";

import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  getDoc,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

import Sidebar from "../../../components/Sidebar";

import BottomNav from "../../../components/BottomNav";

export default function ClassPage() {

  const router = useRouter();

  const params = useParams();

  const classId = params.id;

  const [students, setStudents] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [classData, setClassData] =
    useState<any>(null);

  // FETCH DATA
  useEffect(() => {

    const getData = async () => {

      try {

        // CLASS
        const classRef = doc(
          db,
          "classes",
          String(classId)
        );

        const classSnap =
          await getDoc(classRef);

        if (classSnap.exists()) {

          setClassData(classSnap.data());
        }

        // STUDENTS
        const snapshot = await getDocs(
          collection(
            db,
            "classes",
            String(classId),
            "students"
          )
        );

        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setStudents(data);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);
      }
    };

    getData();

  }, [classId]);

  // DELETE STUDENT
  const deleteStudent = async (
    studentId: string
  ) => {

    const confirmDelete = confirm(
      "Delete Student?"
    );

    if (!confirmDelete) return;

    try {

      await deleteDoc(
        doc(
          db,
          "classes",
          String(classId),
          "students",
          studentId
        )
      );

      setStudents((prev) =>
        prev.filter(
          (item) => item.id !== studentId
        )
      );

      alert("Student Deleted ");

    } catch (error) {

      console.log(error);

      alert("Failed To Delete");
    }
  };

  return (

    <div className="flex min-h-screen bg-[#edf4ff]">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN */}
      <div className="flex-1 pb-32">

        {/* HEADER */}
        <div
          className="
            relative
            overflow-hidden
            bg-gradient-to-br
            from-[#312e81]
            via-[#2563eb]
            to-[#06b6d4]
            px-6
            pt-8
            pb-24
            rounded-b-[50px]
            shadow-2xl
          "
        >

          {/* GLOW */}
          <div
            className="
              absolute
              top-0
              right-0
              w-[300px]
              h-[300px]
              bg-white/10
              blur-3xl
              rounded-full
            "
          />

          {/* TOP */}
          <div className="flex items-center justify-between relative z-10">

            {/* BACK */}
            <button
              onClick={() => router.back()}
              className="
                w-14
                h-14
                rounded-3xl
                bg-white/15
                flex
                items-center
                justify-center
                text-white
                backdrop-blur-xl
              "
            >

              <ArrowLeft />

            </button>

            {/* TITLE */}
            <div className="text-center">

              <div className="flex items-center gap-3 justify-center">

                <GraduationCap
                  size={35}
                  className="text-white"
                />

                <h1 className="text-4xl font-black text-white">

                  Class Room

                </h1>

              </div>

              <p className="text-white/80 mt-2 text-lg">

                Manage Students Smartly 

              </p>
            </div>

            <div className="w-14"></div>
          </div>

          {/* CLASS CARD */}
          <div
            className="
              mt-10
              relative
              z-10
            "
          >

            <div
              className="
                relative
                overflow-hidden
                bg-white/10
                backdrop-blur-2xl
                border
                border-white/20
                rounded-[40px]
                p-8
                shadow-[0_20px_80px_rgba(0,0,0,0.25)]
              "
            >

              {/* GLOW */}
              <div
                className="
                  absolute
                  top-0
                  right-0
                  w-[250px]
                  h-[250px]
                  bg-cyan-400/20
                  blur-3xl
                  rounded-full
                "
              />

              <div className="relative z-10 flex items-center justify-between flex-wrap gap-5">

                {/* LEFT */}
                <div>

                  <p className="text-white/70 text-lg font-medium">

                    Current Class

                  </p>

                  <h1
                    className="
                      text-6xl
                      font-black
                      text-white
                      mt-2
                      tracking-tight
                    "
                  >

                    {classData?.name ||
                      "Class Room"}

                  </h1>

                  <p className="text-cyan-100 mt-3 text-lg">

                    Manage Students Beautifully 

                  </p>

                </div>

                {/* RIGHT */}
                <div
                  className="
                    flex
                    items-center
                    gap-5
                  "
                >

                  {/* TOTAL STUDENTS */}
                  <div
                    className="
                      bg-white/10
                      backdrop-blur-2xl
                      border
                      border-white/20
                      rounded-[30px]
                      px-8
                      py-6
                      text-center
                      min-w-[170px]
                    "
                  >

                    <p className="text-white/70 font-medium">

                      Total Students

                    </p>

                    <h1
                      className="
                        text-5xl
                        font-black
                        text-white
                        mt-2
                      "
                    >

                      {students.length}

                    </h1>
                  </div>

                  {/* ICON */}
                  <div
                    className="
                      hidden
                      md:flex
                      w-32
                      h-32
                      rounded-[35px]
                      bg-white/10
                      backdrop-blur-2xl
                      border
                      border-white/20
                      items-center
                      justify-center
                      shadow-2xl
                    "
                  >

                    <GraduationCap
                      size={60}
                      className="text-white"
                    />

                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <div className="px-5 -mt-14 relative z-20">

          {/* ACTION BUTTONS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* ADD STUDENT */}
            <Link
              href={`/dashboard/class/${classId}/add-student`}
              className="
                group
                relative
                overflow-hidden
                bg-white/90
                backdrop-blur-xl
                rounded-[35px]
                p-8
                shadow-[0_10px_40px_rgba(0,0,0,0.08)]
                border
                border-white
                hover:shadow-[0_20px_60px_rgba(37,99,235,0.18)]
                hover:-translate-y-2
                transition-all
                duration-500
                flex
                flex-col
                items-center
                justify-center
              "
            >

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-br
                  from-blue-500/5
                  to-cyan-400/10
                  opacity-0
                  group-hover:opacity-100
                  transition-all
                  duration-500
                "
              />

              <div
                className="
                  relative
                  z-10
                  w-20
                  h-20
                  rounded-[28px]
                  bg-gradient-to-br
                  from-blue-600
                  via-blue-500
                  to-cyan-400
                  flex
                  items-center
                  justify-center
                  text-white
                  shadow-[0_15px_35px_rgba(59,130,246,0.45)]
                "
              >

                <UserPlus size={36} />

              </div>

              <div className="relative z-10 text-center mt-6">

                <h3
                  className="
                    text-2xl
                    font-black
                    text-gray-800
                  "
                >

                  Add Student

                </h3>

                <p
                  className="
                    text-gray-500
                    mt-2
                    text-sm
                  "
                >

                  Add new students beautifully 

                </p>

              </div>

            </Link>

            {/* ATTENDANCE */}
            <Link
              href={`/dashboard/class/${params.id}/attendance`}
              className="
                group
                relative
                overflow-hidden
                bg-white/90
                backdrop-blur-xl
                rounded-[35px]
                p-8
                shadow-[0_10px_40px_rgba(0,0,0,0.08)]
                border
                border-white
                hover:shadow-[0_20px_60px_rgba(16,185,129,0.18)]
                hover:-translate-y-2
                transition-all
                duration-500
                flex
                flex-col
                items-center
                justify-center
              "
            >

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-br
                  from-green-500/5
                  to-emerald-400/10
                  opacity-0
                  group-hover:opacity-100
                  transition-all
                  duration-500
                "
              />

              <div
                className="
                  relative
                  z-10
                  w-20
                  h-20
                  rounded-[28px]
                  bg-gradient-to-br
                  from-green-500
                  via-emerald-500
                  to-teal-400
                  flex
                  items-center
                  justify-center
                  text-white
                  shadow-[0_15px_35px_rgba(16,185,129,0.45)]
                "
              >

                <ClipboardCheck size={36} />

              </div>

              <div className="relative z-10 text-center mt-6">

                <h3
                  className="
                    text-2xl
                    font-black
                    text-gray-800
                  "
                >

                  Attendance

                </h3>

                <p
                  className="
                    text-gray-500
                    mt-2
                    text-sm
                  "
                >

                  Track daily attendance smartly 

                </p>

              </div>

            </Link>

            {/* REPORTS */}
            <Link
              href={`/dashboard/class/${classId}/reports`}
              className="
                group
                relative
                overflow-hidden
                bg-white/90
                backdrop-blur-xl
                rounded-[35px]
                p-8
                shadow-[0_10px_40px_rgba(0,0,0,0.08)]
                border
                border-white
                hover:shadow-[0_20px_60px_rgba(168,85,247,0.18)]
                hover:-translate-y-2
                transition-all
                duration-500
                flex
                flex-col
                items-center
                justify-center
              "
            >

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-br
                  from-purple-500/5
                  to-pink-400/10
                  opacity-0
                  group-hover:opacity-100
                  transition-all
                  duration-500
                "
              />

              <div
                className="
                  relative
                  z-10
                  w-20
                  h-20
                  rounded-[28px]
                  bg-gradient-to-br
                  from-purple-500
                  via-fuchsia-500
                  to-pink-500
                  flex
                  items-center
                  justify-center
                  text-white
                  shadow-[0_15px_35px_rgba(168,85,247,0.45)]
                "
              >

                <FileText size={36} />

              </div>

              <div className="relative z-10 text-center mt-6">

                <h3
                  className="
                    text-2xl
                    font-black
                    text-gray-800
                  "
                >

                  Reports

                </h3>

                <p
                  className="
                    text-gray-500
                    mt-2
                    text-sm
                  "
                >

                  View analytics & performance 📈

                </p>

              </div>

            </Link>

          </div>

          {/* STUDENTS */}
          <div className="mt-10">

            <div className="flex items-center justify-between mb-6">

              <h2 className="text-4xl font-black text-gray-800">

                Students List

              </h2>

              <div
                className="
                  bg-gradient-to-r
                  from-indigo-600
                  to-cyan-500
                  text-white
                  px-5
                  py-3
                  rounded-2xl
                  font-bold
                "
              >

                {students.length} Students

              </div>
            </div>

            {/* LOADING */}
            {loading ? (

              <div className="text-center py-20">

                <h1 className="text-4xl font-black text-gray-700">

                  Loading...

                </h1>

              </div>

            ) : students.length === 0 ? (

              <div
                className="
                  bg-white
                  rounded-[40px]
                  p-14
                  shadow-xl
                  text-center
                "
              >

                <Sparkles
                  size={60}
                  className="
                    mx-auto
                    text-cyan-500
                  "
                />

                <h2
                  className="
                    text-4xl
                    font-black
                    text-gray-800
                    mt-6
                  "
                >

                  No Students Added

                </h2>

                <p className="text-gray-500 mt-4 text-lg">

                  Add your first student 

                </p>

              </div>

            ) : (

              <div className="space-y-5">

                {students.map((student) => (

                  <div
                    key={student.id}
                    className="
                      bg-white
                      rounded-[35px]
                      p-6
                      shadow-xl
                      hover:scale-[1.01]
                      transition-all
                    "
                  >

                    <div className="flex items-center justify-between flex-wrap gap-5">

                      {/* LEFT */}
                      <div className="flex items-center gap-5">

                        {/* ICON */}
                        <div
                          className="
                            w-20
                            h-20
                            rounded-[28px]
                            bg-gradient-to-br
                            from-indigo-600
                            via-blue-500
                            to-cyan-400
                            flex
                            items-center
                            justify-center
                            text-white
                          "
                        >

                          <GraduationCap size={35} />

                        </div>

                        {/* INFO */}
                        <div>

                          <h3 className="text-2xl font-black text-gray-800">

                            {student.fullName}

                          </h3>

                          <div className="flex gap-3 flex-wrap mt-3">

                            <span
                              className="
                                bg-blue-100
                                text-blue-700
                                px-4
                                py-2
                                rounded-full
                                text-sm
                                font-bold
                              "
                            >

                              Roll #
                              {student.rollNumber}

                            </span>

                            <span
                              className="
                                bg-green-100
                                text-green-700
                                px-4
                                py-2
                                rounded-full
                                text-sm
                                font-bold
                                flex
                                items-center
                                gap-2
                              "
                            >

                              <Phone size={14} />

                              {student.phone}

                            </span>
                          </div>

                        </div>
                      </div>

                      {/* ACTIONS */}
                      <div className="flex gap-3">

                        {/* EDIT */}
                        <Link
                          href={`/dashboard/class/${classId}/add-student/${student.id}`}
                          className="
                            w-14
                            h-14
                            rounded-2xl
                            bg-indigo-100
                            flex
                            items-center
                            justify-center
                          "
                        >

                          <Pencil
                            size={22}
                            className="text-indigo-600"
                          />

                        </Link>

                        {/* DELETE */}
                        <button
                          onClick={() =>
                            deleteStudent(student.id)
                          }
                          className="
                            w-14
                            h-14
                            rounded-2xl
                            bg-red-100
                            flex
                            items-center
                            justify-center
                          "
                        >

                          <Trash2
                            size={22}
                            className="text-red-600"
                          />

                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* MOBILE NAV */}
        <BottomNav />

      </div>
    </div>
  );
}

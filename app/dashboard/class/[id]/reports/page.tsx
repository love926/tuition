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
  collection,
  getDocs,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

import {
  ArrowLeft,
  FileText,
  GraduationCap,
  Search,
  Sparkles,
} from "lucide-react";

export default function ReportsPage() {

  const params = useParams();

  const router = useRouter();

  const classId = params.id;

  const [students, setStudents] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  // FETCH STUDENTS
  useEffect(() => {

    const fetchStudents = async () => {

      try {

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

    fetchStudents();

  }, [classId]);

  // FILTER
  const filteredStudents =
    students.filter((student) =>
      student.fullName
        ?.toLowerCase()
        .includes(search.toLowerCase())
    );

  return (

    <div className="min-h-screen bg-[#edf4ff]">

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
          pb-32
          rounded-b-[55px]
          shadow-[0_20px_80px_rgba(37,99,235,0.35)]
        "
      >

        {/* GLOW */}
        <div
          className="
            absolute
            top-0
            right-0
            w-[350px]
            h-[350px]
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
              backdrop-blur-xl
              flex
              items-center
              justify-center
              text-white
              border
              border-white/20
            "
          >

            <ArrowLeft />

          </button>

          {/* TITLE */}
          <div className="text-center">

            <div className="flex items-center gap-3 justify-center">

              <FileText
                size={38}
                className="text-white"
              />

              <h1 className="text-5xl font-black text-white">

                Reports

              </h1>

            </div>

            <p className="text-white/80 mt-3 text-lg">

              Student Performance Reports 

            </p>
          </div>

          <div className="w-14"></div>
        </div>

        {/* PREMIUM TOTAL CARD */}
        <div className="mt-12 relative z-10">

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

            {/* INNER GLOW */}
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

                  Total Students

                </p>

                <h1
                  className="
                    text-7xl
                    font-black
                    text-white
                    mt-2
                    tracking-tight
                  "
                >

                  {students.length}

                </h1>

                <p className="text-cyan-100 mt-3 text-lg">

                  Manage Reports Beautifully 

                </p>
              </div>

              {/* RIGHT ICON */}
              <div
                className="
                  w-32
                  h-32
                  rounded-[35px]
                  bg-white/10
                  backdrop-blur-2xl
                  border
                  border-white/20
                  flex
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

      {/* CONTENT */}
      <div className="px-5 -mt-16 relative z-20">

        {/* SEARCH */}
        <div
          className="
            bg-white/80
            backdrop-blur-2xl
            border
            border-white/40
            rounded-[32px]
            p-5
            shadow-[0_10px_40px_rgba(0,0,0,0.08)]
            flex
            items-center
            gap-4
          "
        >

          <Search
            size={24}
            className="text-gray-500"
          />

          <input
            type="text"
            placeholder="Search Student..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="
              w-full
              bg-transparent
              outline-none
              text-lg
              font-medium
            "
          />

        </div>

        {/* STUDENTS */}
        <div className="mt-8">

          {loading ? (

            <div className="text-center py-20">

              <h1 className="text-4xl font-black text-gray-700">

                Loading...

              </h1>

            </div>

          ) : filteredStudents.length === 0 ? (

            <div
              className="
                bg-white
                rounded-[40px]
                p-14
                shadow-xl
                text-center
                mt-10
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

                No Students Found

              </h2>

              <p className="text-gray-500 mt-3 text-lg">

                Add Students To Generate Reports 

              </p>

            </div>

          ) : (

            <div className="space-y-6">

              {filteredStudents.map((student) => (

                <div
                  key={student.id}
                  className="
                    group
                    relative
                    overflow-hidden
                    bg-white/80
                    backdrop-blur-2xl
                    border
                    border-white/40
                    rounded-[38px]
                    p-6
                    shadow-[0_10px_40px_rgba(0,0,0,0.08)]
                    hover:shadow-[0_20px_60px_rgba(37,99,235,0.25)]
                    hover:-translate-y-1
                    transition-all
                    duration-300
                  "
                >

                  {/* CARD GLOW */}
                  <div
                    className="
                      absolute
                      top-0
                      right-0
                      w-[180px]
                      h-[180px]
                      bg-cyan-200/30
                      blur-3xl
                      rounded-full
                    "
                  />

                  <div className="relative z-10 flex items-center justify-between flex-wrap gap-5">

                    {/* LEFT */}
                    <div className="flex items-center gap-5">

                      {/* ICON */}
                      <div
                        className="
                          w-24
                          h-24
                          rounded-[30px]
                          bg-gradient-to-br
                          from-[#4f46e5]
                          via-[#2563eb]
                          to-[#06b6d4]
                          flex
                          items-center
                          justify-center
                          text-white
                          shadow-2xl
                          group-hover:scale-110
                          transition-all
                        "
                      >

                        <GraduationCap size={40} />

                      </div>

                      {/* INFO */}
                      <div>

                        <h2
                          className="
                            text-3xl
                            font-black
                            text-gray-800
                          "
                        >

                          {student.fullName}

                        </h2>

                        <div className="flex gap-3 mt-4 flex-wrap">

                          {/* ROLL */}
                          <span
                            className="
                              bg-gradient-to-r
                              from-blue-100
                              to-cyan-100
                              text-blue-700
                              px-5
                              py-2
                              rounded-full
                              text-sm
                              font-black
                              shadow-sm
                            "
                          >

                            Roll #
                            {student.rollNumber}

                          </span>

                          {/* ATTENDANCE */}
                          <span
                            className="
                              bg-gradient-to-r
                              from-green-100
                              to-emerald-100
                              text-green-700
                              px-5
                              py-2
                              rounded-full
                              text-sm
                              font-black
                              shadow-sm
                            "
                          >

                            {student.attendance ||
                              "Present"}

                          </span>

                        </div>
                      </div>
                    </div>

                    {/* BUTTON */}
                    <Link
                      href={`/dashboard/class/${classId}/reports/${student.id}`}
                      className="
                        relative
                        overflow-hidden
                        bg-gradient-to-r
                        from-[#4f46e5]
                        via-[#2563eb]
                        to-[#06b6d4]
                        text-white
                        px-8
                        py-4
                        rounded-[22px]
                        font-black
                        shadow-[0_10px_30px_rgba(37,99,235,0.35)]
                        hover:scale-105
                        transition-all
                      "
                    >

                      <span className="relative z-10">

                        View Report

                      </span>

                    </Link>

                  </div>
                </div>

              ))}

            </div>

          )}
        </div>
      </div>
    </div>
  );
}

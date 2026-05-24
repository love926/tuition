"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
  useRouter,
} from "next/navigation";

import {
  ArrowLeft,
  CalendarDays,
  BookOpen,
  Sparkles,
  Trophy,
  Users,
  Pencil,
  Activity,
  Save,
} from "lucide-react";

import {
  collection,
  onSnapshot,
  addDoc,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

export default function QuizPage() {

  const params = useParams();

  const router = useRouter();

  const classId = params.id;

  const [students,
    setStudents] =
    useState<any[]>([]);

  const [loading,
    setLoading] =
    useState(false);

  // QUIZ TITLE

  const [quizTitle,
    setQuizTitle] =
    useState("");

  // TOTAL MARKS

  const [totalMarks,
    setTotalMarks] =
    useState(10);

  // DATE

  const [selectedDate,
    setSelectedDate] =
    useState(
      new Date()
        .toISOString()
        .split("T")[0]
    );

  // =========================================
  // LIVE FIREBASE DATA
  // =========================================

  useEffect(() => {

    const studentsRef =
      collection(
        db,
        "classes",
        String(classId),
        "students"
      );

    const unsubscribe =
      onSnapshot(
        studentsRef,
        (snapshot) => {

          const data =
            snapshot.docs.map(
              (
                doc,
                index
              ) => ({

                id: doc.id,

                rank:
                  index + 1,

                ...doc.data(),

                marks: "",
              })
            );

          setStudents(data);
        }
      );

    return () =>
      unsubscribe();

  }, [classId]);

  // =========================================
  // UPDATE MARKS
  // =========================================

  const updateMarks = (
    studentId: string,
    value: string
  ) => {

    setStudents((prev) =>
      prev.map((student) =>
        student.id === studentId
          ? {
              ...student,
              marks: value,
            }
          : student
      )
    );
  };

  // =========================================
  // SAVE QUIZ
  // =========================================

  const saveQuiz =
    async () => {

      try {

        if (!quizTitle) {

          alert(
            "Enter Quiz Title 🚫"
          );

          return;
        }

        setLoading(true);

        for (const student of students) {

          await addDoc(

            collection(
              db,
              "classes",
              String(classId),
              "quizzes"
            ),

            {
              studentId:
                student.id,

              studentName:
                student.fullName,

              rollNumber:
                student.rollNumber,

              marks:
                Number(
                  student.marks || 0
                ),

              totalMarks:
                Number(
                  totalMarks
                ),

              percentage:
                (
                  (Number(
                    student.marks || 0
                  ) /
                    Number(
                      totalMarks
                    )) *
                  100
                ).toFixed(0),

              quizTitle,

              date:
                selectedDate,

              createdAt:
                Date.now(),
            }
          );
        }

        alert(
          "Quiz Saved Successfully 🚀"
        );

        setQuizTitle("");

        setStudents((prev) =>
          prev.map((student) => ({
            ...student,
            marks: "",
          }))
        );

      } catch (error) {

        console.log(error);

        alert(
          "Failed To Save Quiz 🚫"
        );

      } finally {

        setLoading(false);
      }
    };

  return (

    <div
      className="
        min-h-screen
        bg-[#020617]
        text-white
        relative
        overflow-hidden
        pb-32
      "
    >

      {/* BACKGROUND GLOW */}

      <div
        className="
          fixed
          top-[-250px]
          left-[-150px]
          w-[600px]
          h-[600px]
          bg-cyan-500/10
          blur-[140px]
          rounded-full
        "
      />

      <div
        className="
          fixed
          bottom-[-250px]
          right-[-150px]
          w-[600px]
          h-[600px]
          bg-violet-500/10
          blur-[140px]
          rounded-full
        "
      />

      {/* HEADER */}

      <div
        className="
          sticky
          top-0
          z-50
          backdrop-blur-3xl
          bg-[#020617]/80
          border-b
          border-[#1e293b]
          px-6
          py-6
        "
      >

        {/* TOP */}

        <div className="flex items-center justify-between">

          {/* LEFT */}

          <div className="flex items-center gap-5">

            <button
              onClick={() =>
                router.back()
              }
              className="
                w-16
                h-16
                rounded-[28px]
                bg-[#0f172a]
                border
                border-[#334155]
                flex
                items-center
                justify-center
                hover:scale-105
                transition-all
              "
            >

              <ArrowLeft size={24} />

            </button>

            <div>

              <h1
                className="
                  text-5xl
                  font-black
                  bg-gradient-to-r
                  from-cyan-400
                  via-blue-400
                  to-violet-500
                  text-transparent
                  bg-clip-text
                "
              >

                Quiz Management

              </h1>

              <p className="text-[#94a3b8] mt-2 text-lg">

                Premium Live Quiz Dashboard

              </p>

            </div>
          </div>

          {/* LIVE */}

          <div
            className="
              hidden
              lg:flex
              items-center
              gap-3
              px-6
              py-4
              rounded-2xl
              bg-cyan-500/10
              border
              border-cyan-500/20
              text-cyan-300
              font-black
            "
          >

            <Activity size={18} />

            LIVE DATABASE

          </div>

        </div>

        {/* FORM */}

        <div
          className="
            grid
            md:grid-cols-3
            gap-6
            mt-10
          "
        >

          {/* QUIZ TITLE */}

          <div className="space-y-3">

            <label
              className="
                text-[#94a3b8]
                uppercase
                tracking-wider
                text-sm
                font-bold
              "
            >

              Quiz Title

            </label>

            <div
              className="
                h-16
                bg-[#0f172a]
                border
                border-[#334155]
                rounded-2xl
                px-5
                flex
                items-center
                gap-4
                focus-within:border-cyan-400
                transition-all
              "
            >

              <BookOpen
                className="
                  text-cyan-400
                "
              />

              <input
                type="text"
                placeholder="Chapter 5 Test"
                value={quizTitle}
                onChange={(e) =>
                  setQuizTitle(
                    e.target.value
                  )
                }
                className="
                  bg-transparent
                  outline-none
                  w-full
                  text-lg
                  font-semibold
                  placeholder:text-[#64748b]
                "
              />

            </div>

          </div>

          {/* TOTAL MARKS */}

          <div className="space-y-3">

            <label
              className="
                text-[#94a3b8]
                uppercase
                tracking-wider
                text-sm
                font-bold
              "
            >

              Total Marks

            </label>

            <input
              type="number"
              value={totalMarks}
              onChange={(e) =>
                setTotalMarks(
                  Number(
                    e.target.value
                  )
                )
              }
              className="
                h-16
                w-full
                bg-[#0f172a]
                border
                border-[#334155]
                rounded-2xl
                px-5
                outline-none
                text-lg
                font-semibold
                focus:border-cyan-400
                focus:ring-4
                focus:ring-cyan-500/20
                transition-all
              "
            />

          </div>

          {/* DATE */}

          <div className="space-y-3">

            <label
              className="
                text-[#94a3b8]
                uppercase
                tracking-wider
                text-sm
                font-bold
              "
            >

              Quiz Date

            </label>

            <div
              className="
                h-16
                bg-[#0f172a]
                border
                border-[#334155]
                rounded-2xl
                px-5
                flex
                items-center
                gap-4
              "
            >

              <CalendarDays
                className="
                  text-cyan-400
                "
              />

              <input
                type="date"
                value={selectedDate}
                onChange={(e) =>
                  setSelectedDate(
                    e.target.value
                  )
                }
                className="
                  bg-transparent
                  outline-none
                  w-full
                  text-lg
                  font-semibold
                "
              />

            </div>

          </div>

        </div>
      </div>

      {/* STATS */}

      <div
        className="
          grid
          md:grid-cols-3
          gap-6
          px-6
          mt-8
        "
      >

        {/* CARD */}

        <div
          className="
            rounded-[40px]
            bg-gradient-to-br
            from-cyan-500
            to-blue-700
            p-8
            shadow-[0_20px_80px_rgba(6,182,212,0.35)]
          "
        >

          <Users size={40} />

          <p className="text-white/80 mt-6 text-lg">

            Students

          </p>

          <h1 className="text-7xl font-black mt-3">

            {students.length}

          </h1>

        </div>

        {/* CARD */}

        <div
          className="
            rounded-[40px]
            bg-gradient-to-br
            from-[#111827]
            to-[#1e293b]
            border
            border-[#334155]
            p-8
          "
        >

          <Trophy size={40} />

          <p className="text-[#94a3b8] mt-6 text-lg">

            Total Marks

          </p>

          <h1 className="text-7xl font-black mt-3">

            {totalMarks}

          </h1>

        </div>

        {/* CARD */}

        <div
          className="
            rounded-[40px]
            bg-gradient-to-br
            from-[#111827]
            to-[#1e293b]
            border
            border-[#334155]
            p-8
          "
        >

          <Sparkles size={40} />

          <p className="text-[#94a3b8] mt-6 text-lg">

            Quiz Status

          </p>

          <h1 className="text-4xl font-black mt-5 text-cyan-400">

            LIVE

          </h1>

        </div>

      </div>

      {/* STUDENTS */}

      <div className="px-6 mt-10 space-y-8">

        {students.map(
          (
            student,
            index
          ) => (

            <div
              key={student.id}
              className="
                rounded-[40px]
                bg-gradient-to-br
                from-[#111827]
                to-[#1e293b]
                border
                border-[#334155]
                p-7
                shadow-[0_20px_80px_rgba(0,0,0,0.35)]
                hover:border-cyan-500/40
                transition-all
              "
            >

              <div
                className="
                  flex
                  flex-col
                  xl:flex-row
                  xl:items-center
                  xl:justify-between
                  gap-8
                "
              >

                {/* LEFT */}

                <div className="flex items-center gap-5">

                  {/* NUMBER */}

                  <div
                    className="
                      w-14
                      h-14
                      rounded-2xl
                      bg-gradient-to-r
                      from-cyan-500
                      to-blue-600
                      flex
                      items-center
                      justify-center
                      font-black
                      text-lg
                    "
                  >

                    {index + 1}

                  </div>

                  {/* IMAGE */}

                  <div className="relative">

                    <div
                      className="
                        absolute
                        inset-0
                        rounded-[28px]
                        bg-cyan-500/20
                        blur-xl
                      "
                    />

                    <img
                      src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${student.fullName}`}
                      className="
                        relative
                        w-20
                        h-20
                        rounded-[28px]
                        bg-white
                        border
                        border-[#334155]
                      "
                    />

                  </div>

                  {/* INFO */}

                  <div>

                    <h1 className="text-3xl font-black">

                      {student.fullName}

                    </h1>

                    <p className="text-[#94a3b8] mt-2">

                      Roll #
                      {student.rollNumber}

                    </p>

                  </div>

                </div>

                {/* MARKS */}

                <div className="space-y-3">

                  <label
                    className="
                      text-[#94a3b8]
                      uppercase
                      tracking-wider
                      text-sm
                      font-bold
                    "
                  >

                    Student Marks

                  </label>

                  <div
                    className="
                      flex
                      items-center
                      gap-4
                    "
                  >

                    {/* INPUT */}

                    <div
                      className="
                        h-16
                        w-40
                        bg-[#020617]
                        border
                        border-[#334155]
                        rounded-2xl
                        px-5
                        flex
                        items-center
                        gap-4
                        focus-within:border-cyan-400
                        focus-within:ring-4
                        focus-within:ring-cyan-500/20
                        transition-all
                      "
                    >

                      <Pencil
                        size={18}
                        className="
                          text-cyan-400
                        "
                      />

                      <input
                        type="number"
                        placeholder="0"
                        value={student.marks}
                        onChange={(e) =>
                          updateMarks(
                            student.id,
                            e.target.value
                          )
                        }
                        className="
                          bg-transparent
                          outline-none
                          w-full
                          text-2xl
                          font-black
                          text-cyan-300
                          placeholder:text-[#475569]
                        "
                      />

                    </div>

                    {/* TOTAL */}

                    <div
                      className="
                        h-16
                        px-6
                        rounded-2xl
                        bg-violet-500/20
                        border
                        border-violet-500/20
                        flex
                        items-center
                        justify-center
                        font-black
                        text-violet-300
                        text-xl
                      "
                    >

                      /
                      {" "}
                      {totalMarks}

                    </div>

                  </div>

                </div>

              </div>

            </div>
          )
        )}

        {/* SAVE BUTTON */}

        {students.length > 0 && (

          <button
            onClick={saveQuiz}
            disabled={loading}
            className="
              w-full
              mt-12
              py-7
              rounded-[35px]
              bg-gradient-to-r
              from-cyan-500
              via-blue-500
              to-violet-600
              text-white
              text-3xl
              font-black
              shadow-[0_20px_80px_rgba(59,130,246,0.55)]
              hover:scale-[1.01]
              active:scale-95
              transition-all
              flex
              items-center
              justify-center
              gap-4
            "
          >

            <Save size={28} />

            {loading
              ? "Saving Quiz..."
              : "Save Quiz "}

          </button>
        )}

      </div>
    </div>
  );
}

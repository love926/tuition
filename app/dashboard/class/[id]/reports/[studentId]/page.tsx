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
  doc,
  getDoc,
  collection,
  getDocs,
  onSnapshot,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

import jsPDF from "jspdf";

import {
  ArrowLeft,
  Download,
  GraduationCap,
  BadgeCheck,
  ClipboardCheck,
  BookOpen,
  FileText,
  Sparkles,
} from "lucide-react";

export default function StudentReportPage() {

  const params = useParams();

  const router = useRouter();

  const classId = params.id;

  const studentId =
    params.studentId;

  const [loading, setLoading] =
    useState(true);

  const [student, setStudent] =
    useState<any>(null);

  const [settings, setSettings] =
    useState<any>(null);

  // =========================
  // FETCH DATA
  // =========================

  useEffect(() => {

    let unsubscribeReports: any;

    const fetchData = async () => {

      try {

        // =========================
        // STUDENT
        // =========================

        const studentRef = doc(
          db,
          "classes",
          String(classId),
          "students",
          String(studentId)
        );

        const studentSnap =
          await getDoc(studentRef);

        if (!studentSnap.exists()) {

          setLoading(false);

          return;
        }

        const studentData =
          studentSnap.data();

        // =========================
        // ATTENDANCE
        // =========================

        const attendanceSnapshot =
          await getDocs(

            collection(
              db,
              "classes",
              String(classId),
              "attendance"
            )
          );

        const studentAttendance =
          attendanceSnapshot.docs.filter(
            (attendanceDoc) => {

              const attendanceData =
                attendanceDoc.data();

              return (
                attendanceData.studentId ===
                String(studentId)
              );
            }
          );

        const presentCount =
          studentAttendance.filter(
            (item) =>
              item.data().status ===
              "Present"
          ).length;

        const absentCount =
          studentAttendance.filter(
            (item) =>
              item.data().status ===
              "Absent"
          ).length;

        const totalDays =
          studentAttendance.length;

        const attendancePercentage =
          totalDays > 0
            ? Math.round(
                (
                  presentCount /
                  totalDays
                ) * 100
              )
            : 0;

        // =========================
        // LIVE REPORTS
        // =========================

        unsubscribeReports =
          onSnapshot(

            collection(
              db,
              "classes",
              String(classId),
              "monthlyReports"
            ),

            (snapshot) => {

              const loadQuizData =
                async () => {

                  const studentReport =
                    snapshot.docs.find(
                      (reportDoc) => {

                        const reportData =
                          reportDoc.data();

                        return (
                          reportData.studentId ===
                          String(studentId)
                        );
                      }
                    );

                  const reportData =
                    studentReport?.data() || {};

                  // =========================
                  // QUIZ FETCH
                  // =========================

                  const quizSnapshot =
                    await getDocs(

                      collection(
                        db,
                        "classes",
                        String(classId),
                        "quizzes"
                      )
                    );

                  const studentQuizzes =
                    quizSnapshot.docs.filter(
                      (quizDoc) => {

                        const quizData =
                          quizDoc.data();

                        return (
                          quizData.studentId ===
                          String(studentId)
                        );
                      }
                    );

                  // TOTAL MARKS

                  const quizTotal =
                    studentQuizzes.reduce(

                      (
                        total: number,
                        quizDoc: any
                      ) =>

                        total +
                        Number(
                          quizDoc.data()
                            .totalMarks || 0
                        ),

                      0
                    );

                  // OBTAINED MARKS

                  const quizObtained =
                    studentQuizzes.reduce(

                      (
                        total: number,
                        quizDoc: any
                      ) =>

                        total +
                        Number(
                          quizDoc.data()
                            .marks || 0
                        ),

                      0
                    );

                  // =========================
                  // PERCENTAGE
                  // =========================

                  const percentage =
                    quizTotal > 0

                      ? Math.round(
                          (
                            quizObtained /
                            quizTotal
                          ) * 100
                        )

                      : 0;

                  // =========================
                  // AUTO GRADE
                  // =========================

                  let calculatedGrade =
                    "F";

                  if (
                    percentage >= 90
                  ) {

                    calculatedGrade =
                      "A+";
                  }

                  else if (
                    percentage >= 80
                  ) {

                    calculatedGrade =
                      "A";
                  }

                  else if (
                    percentage >= 70
                  ) {

                    calculatedGrade =
                      "B";
                  }

                  else if (
                    percentage >= 60
                  ) {

                    calculatedGrade =
                      "C";
                  }

                  else if (
                    percentage >= 50
                  ) {

                    calculatedGrade =
                      "D";
                  }

                  // =========================
                  // FINAL DATA
                  // =========================

                  setStudent({

                    id: studentSnap.id,

                    ...studentData,

                    attendancePercentage,

                    presentCount,

                    absentCount,

                    // QUIZ

                    quizObtained,

                    quizTotal,

                    // GRADE

                    grade:
                      calculatedGrade,

                    // HOMEWORK

                    homeworkStatus:
                      reportData?.homework ||
                      "No Homework",

                    // REMARKS

                    teacherRemarks:
                      reportData?.remarks ||
                      "No Remarks",

                    // FEES

                    feeStatus:
                      studentData?.feeStatus ||
                      "Unknown",
                  });

                  setLoading(false);
                };

              loadQuizData();
            }
          );

        // =========================
        // SETTINGS
        // =========================

        const settingsRef = doc(
          db,
          "settings",
          "school"
        );

        const settingsSnap =
          await getDoc(settingsRef);

        if (
          settingsSnap.exists()
        ) {

          setSettings(
            settingsSnap.data()
          );
        }

      } catch (error) {

        console.log(error);

        setLoading(false);
      }
    };

    fetchData();

    return () => {

      if (
        unsubscribeReports
      ) {

        unsubscribeReports();
      }
    };

  }, [classId, studentId]);

  // =========================
  // PDF DOWNLOAD
  // =========================

  const downloadPDF = () => {

  if (!student) return;

  const pdf = new jsPDF();

  // =========================
  // COLORS
  // =========================

  const cyan = [6, 182, 212];

  const blue = [59, 130, 246];

  const purple = [139, 92, 246];

  const green = [34, 197, 94];

  const dark = [7, 12, 30];

  const card = [15, 23, 42];

  const white = [255, 255, 255];

  const gray = [148, 163, 184];

  // =========================
  // BACKGROUND
  // =========================

  pdf.setFillColor(
    dark[0],
    dark[1],
    dark[2]
  );

  pdf.rect(
    0,
    0,
    210,
    297,
    "F"
  );

  // =========================
  // OUTER BORDER
  // =========================

  pdf.setDrawColor(
    cyan[0],
    cyan[1],
    cyan[2]
  );

  pdf.setLineWidth(2);

  pdf.roundedRect(
    5,
    5,
    200,
    287,
    8,
    8
  );

  // =========================
  // HEADER
  // =========================

  pdf.setFillColor(
    10,
    18,
    40
  );

  pdf.roundedRect(
    10,
    10,
    190,
    38,
    6,
    6,
    "F"
  );

  // TOP GLOW

  pdf.setFillColor(
    cyan[0],
    cyan[1],
    cyan[2]
  );

  pdf.rect(
    10,
    44,
    190,
    2,
    "F"
  );

  // SCHOOL NAME

  pdf.setTextColor(
    white[0],
    white[1],
    white[2]
  );

  pdf.setFontSize(24);

  pdf.setFont(
    "helvetica",
    "bold"
  );

  pdf.text(
    settings?.schoolName ||
    "EduTrack School",
    18,
    28
  );

  // SUBTITLE

  pdf.setTextColor(
    gray[0],
    gray[1],
    gray[2]
  );

  pdf.setFontSize(11);

  pdf.text(
    "Premium Student Analytics Report",
    18,
    38
  );

  // =========================
  // TITLE
  // =========================

  pdf.setTextColor(
    cyan[0],
    cyan[1],
    cyan[2]
  );

  pdf.setFontSize(22);

  pdf.setFont(
    "helvetica",
    "bold"
  );

  pdf.text(
    "MONTHLY PERFORMANCE REPORT",
    24,
    65
  );

  // =========================
  // STUDENT CARD
  // =========================

  pdf.setFillColor(
    card[0],
    card[1],
    card[2]
  );

  pdf.roundedRect(
    15,
    75,
    180,
    38,
    5,
    5,
    "F"
  );

  pdf.setTextColor(
    white[0],
    white[1],
    white[2]
  );

  pdf.setFontSize(15);

  pdf.text(
    `Student: ${student.fullName}`,
    22,
    91
  );

  pdf.text(
    `Roll Number: ${student.rollNumber}`,
    22,
    103
  );

  // =========================
  // STATUS BADGES
  // =========================

  const badge = (
    text: string,
    x: number,
    y: number,
    color: number[]
  ) => {

    pdf.setFillColor(
      color[0],
      color[1],
      color[2]
    );

    pdf.roundedRect(
      x,
      y,
      42,
      10,
      3,
      3,
      "F"
    );

    pdf.setTextColor(
      255,
      255,
      255
    );

    pdf.setFontSize(9);

    pdf.text(
      text,
      x + 5,
      y + 6.5
    );
  };

  badge(
    `Attendance ${student.attendancePercentage}%`,
    15,
    120,
    green
  );

  badge(
    `Quiz ${student.quizObtained}/${student.quizTotal}`,
    63,
    120,
    purple
  );

  // =========================
  // CARD FUNCTION
  // =========================

  const drawCard = (
    title: string,
    value: string,
    x: number,
    y: number,
    lineColor: number[]
  ) => {

    pdf.setFillColor(
      card[0],
      card[1],
      card[2]
    );

    pdf.roundedRect(
      x,
      y,
      82,
      30,
      4,
      4,
      "F"
    );

    pdf.setFillColor(
      lineColor[0],
      lineColor[1],
      lineColor[2]
    );

    pdf.rect(
      x,
      y,
      82,
      2,
      "F"
    );

    pdf.setTextColor(
      gray[0],
      gray[1],
      gray[2]
    );

    pdf.setFontSize(10);

    pdf.text(
      title,
      x + 5,
      y + 10
    );

    pdf.setTextColor(
      white[0],
      white[1],
      white[2]
    );

    pdf.setFontSize(16);

    pdf.setFont(
      "helvetica",
      "bold"
    );

    pdf.text(
      value,
      x + 5,
      y + 22
    );
  };

  // =========================
  // MONTHLY PERFORMANCE DATA
  // =========================

  let y = 138;

  drawCard(
    "Discipline",
    student.discipline ||
      "Excellent",
    15,
    y,
    cyan
  );

  drawCard(
    "Punctuality",
    student.punctuality ||
      "Good",
    108,
    y,
    blue
  );

  y += 38;

  drawCard(
    "Homework",
    student.homeworkStatus ||
      "Completed",
    15,
    y,
    purple
  );

  drawCard(
    "Behavior",
    student.behavior ||
      "Excellent",
    108,
    y,
    green
  );

  y += 38;

  drawCard(
    "Participation",
    student.participation ||
      "Active",
    15,
    y,
    cyan
  );

  drawCard(
    "Learning",
    student.learningProgress ||
      "Improving",
    108,
    y,
    blue
  );

  // =========================
  // ATTENDANCE ANALYTICS
  // =========================

  pdf.setFillColor(
    card[0],
    card[1],
    card[2]
  );

  pdf.roundedRect(
    15,
    260,
    180,
    18,
    4,
    4,
    "F"
  );

  pdf.setTextColor(
    white[0],
    white[1],
    white[2]
  );

  pdf.setFontSize(11);

  pdf.text(
    "Attendance Analytics",
    22,
    271
  );

  // BAR BG

  pdf.setFillColor(
    40,
    40,
    40
  );

  pdf.roundedRect(
    85,
    266,
    90,
    5,
    3,
    3,
    "F"
  );

  // BAR VALUE

  const width =
    (student.attendancePercentage / 100) * 90;

  pdf.setFillColor(
    green[0],
    green[1],
    green[2]
  );

  pdf.roundedRect(
    85,
    266,
    width,
    5,
    3,
    3,
    "F"
  );

  // =========================
  // REMARKS
  // =========================

  pdf.setFillColor(
    card[0],
    card[1],
    card[2]
  );

  pdf.roundedRect(
    15,
    220,
    180,
    32,
    5,
    5,
    "F"
  );

  pdf.setTextColor(
    cyan[0],
    cyan[1],
    cyan[2]
  );

  pdf.setFontSize(13);

  pdf.text(
    "Teacher Remarks",
    22,
    234
  );

  pdf.setTextColor(
    white[0],
    white[1],
    white[2]
  );

  pdf.setFontSize(10);

  const remarks =
    pdf.splitTextToSize(
      student.teacherRemarks ||
      "Excellent Performance",
      160
    );

  pdf.text(
    remarks,
    22,
    244
  );

  // =========================
  // SIGNATURES
  // =========================

  pdf.setDrawColor(
    cyan[0],
    cyan[1],
    cyan[2]
  );

  pdf.line(
    20,
    286,
    70,
    286
  );

  pdf.line(
    130,
    286,
    180,
    286
  );

  pdf.setTextColor(
    white[0],
    white[1],
    white[2]
  );

  pdf.setFontSize(9);

  pdf.text(
    "Class Teacher",
    28,
    291
  );

  pdf.text(
    settings?.principalName ||
    "Principal",
    142,
    291
  );

  // =========================
  // SAVE
  // =========================

  pdf.save(
    `${student.fullName}-monthly-report.pdf`
  );
};

  // =========================
  // LOADING
  // =========================

  if (loading) {

    return (

      <div
        className="
          min-h-screen
          flex
          items-center
          justify-center
          bg-[#edf4ff]
        "
      >

        <h1 className="text-4xl font-black">

          Loading Report...

        </h1>

      </div>
    );
  }

  // =========================
  // NOT FOUND
  // =========================

  if (!student) {

    return (

      <div
        className="
          min-h-screen
          flex
          items-center
          justify-center
          bg-[#edf4ff]
        "
      >

        <h1 className="text-4xl font-black">

          Student Not Found

        </h1>

      </div>
    );
  }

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

        {/* TOP */}

        <div className="flex items-center justify-between relative z-10">

          <button
            onClick={() =>
              router.back()
            }
            className="
              w-14
              h-14
              rounded-3xl
              bg-white/15
              flex
              items-center
              justify-center
              text-white
            "
          >

            <ArrowLeft />

          </button>

          <div className="text-center">

            <div className="flex items-center gap-3 justify-center">

              <FileText
                size={38}
                className="text-white"
              />

              <h1 className="text-5xl font-black text-white">

                Student Report

              </h1>

            </div>

            <p className="text-white/80 mt-3 text-lg">

              Performance Analytics

            </p>

          </div>

          <div className="w-14"></div>

        </div>

        {/* STUDENT */}

        <div className="mt-12 relative z-10">

          <div
            className="
              bg-white/10
              backdrop-blur-2xl
              rounded-[40px]
              p-8
            "
          >

            <div className="flex items-center gap-6 flex-wrap">

              <div
                className="
                  w-28
                  h-28
                  rounded-[35px]
                  bg-white/10
                  flex
                  items-center
                  justify-center
                  text-white
                "
              >

                <GraduationCap size={50} />

              </div>

              <div>

                <h1 className="text-5xl font-black text-white">

                  {student.fullName}

                </h1>

                <div className="flex gap-3 mt-5 flex-wrap">

                  <span
                    className="
                      bg-white/15
                      text-white
                      px-5
                      py-2
                      rounded-full
                      font-bold
                    "
                  >

                    Roll #
                    {student.rollNumber}

                  </span>

                  <span
                    className="
                      bg-green-400/20
                      text-green-100
                      px-5
                      py-2
                      rounded-full
                      font-bold
                    "
                  >

                    {student.attendancePercentage}%

                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* CONTENT */}

      <div className="px-5 -mt-16 relative z-20">

        <div className="grid md:grid-cols-2 gap-6">

          {/* ATTENDANCE */}

          <div
            className="
              bg-white
              rounded-[35px]
              p-7
              shadow-xl
            "
          >

            <div className="flex items-center gap-4">

              <div
                className="
                  w-16
                  h-16
                  rounded-3xl
                  bg-gradient-to-r
                  from-blue-500
                  to-cyan-400
                  flex
                  items-center
                  justify-center
                  text-white
                "
              >

                <ClipboardCheck size={30} />

              </div>

              <div>

                <h2 className="text-3xl font-black">

                  Attendance

                </h2>

                <p className="text-gray-500">

                  Student Presence Analytics

                </p>

              </div>

            </div>

            <div className="mt-8">

              <div className="flex justify-between">

                <span className="font-semibold">

                  Attendance %

                </span>

                <span className="font-black text-blue-600">

                  {student.attendancePercentage}%

                </span>

              </div>

              <div className="w-full bg-gray-200 rounded-full h-4 mt-4 overflow-hidden">

                <div
                  style={{
                    width: `${student.attendancePercentage}%`,
                  }}
                  className="
                    h-full
                    bg-gradient-to-r
                    from-blue-500
                    to-cyan-400
                  "
                />

              </div>

              <div className="flex justify-between mt-5">

                <p>

                  Present:
                  {" "}

                  <span className="font-black text-green-600">

                    {student.presentCount}

                  </span>

                </p>

                <p>

                  Absent:
                  {" "}

                  <span className="font-black text-red-500">

                    {student.absentCount}

                  </span>

                </p>

              </div>

            </div>

          </div>

          {/* FEES */}

          <div
            className="
              bg-white
              rounded-[35px]
              p-7
              shadow-xl
            "
          >

            <div className="flex items-center gap-4">

              <div
                className="
                  w-16
                  h-16
                  rounded-3xl
                  bg-gradient-to-r
                  from-green-500
                  to-emerald-400
                  flex
                  items-center
                  justify-center
                  text-white
                "
              >

                <BadgeCheck size={30} />

              </div>

              <div>

                <h2 className="text-3xl font-black">

                  Fee Status

                </h2>

                <p className="text-gray-500">

                  Monthly Payment Status

                </p>

              </div>

            </div>

            <div className="mt-8">

              <div
                className="
                  inline-flex
                  px-6
                  py-3
                  rounded-full
                  font-black
                  text-lg
                  bg-yellow-100
                  text-yellow-700
                "
              >

                {student.feeStatus}

              </div>

            </div>

          </div>

          {/* QUIZ */}

          <div
            className="
              bg-white
              rounded-[35px]
              p-7
              shadow-xl
            "
          >

            <div className="flex items-center gap-4">

              <div
                className="
                  w-16
                  h-16
                  rounded-3xl
                  bg-gradient-to-r
                  from-yellow-400
                  to-orange-500
                  flex
                  items-center
                  justify-center
                  text-white
                "
              >

                <BookOpen size={30} />

              </div>

              <div>

                <h2 className="text-3xl font-black">

                  Quiz Marks

                </h2>

                <p className="text-gray-500">

                  Student Academic Progress

                </p>

              </div>

            </div>

            <div className="mt-8">

              <h1 className="text-6xl font-black text-yellow-500">

                {student.quizObtained}

                <span className="text-3xl text-gray-400">

                  /{student.quizTotal}

                </span>

              </h1>

            </div>

          </div>

          {/* HOMEWORK */}

          <div
            className="
              bg-white
              rounded-[35px]
              p-7
              shadow-xl
            "
          >

            <div className="flex items-center gap-4">

              <div
                className="
                  w-16
                  h-16
                  rounded-3xl
                  bg-gradient-to-r
                  from-purple-500
                  to-pink-500
                  flex
                  items-center
                  justify-center
                  text-white
                "
              >

                <Sparkles size={30} />

              </div>

              <div>

                <h2 className="text-3xl font-black">

                  Homework

                </h2>

                <p className="text-gray-500">

                  Homework Completion Status

                </p>

              </div>

            </div>

            <div className="mt-8">

              <div
                className="
                  inline-flex
                  px-6
                  py-3
                  rounded-full
                  font-black
                  text-lg
                  bg-purple-100
                  text-purple-700
                "
              >

                {student.homeworkStatus}

              </div>

            </div>

          </div>

        </div>

        {/* REMARKS */}

        <div
          className="
            mt-6
            bg-white
            rounded-[35px]
            p-8
            shadow-xl
          "
        >

          <h2 className="text-4xl font-black">

            Teacher Remarks

          </h2>

          <p className="text-xl text-gray-600 mt-5 leading-relaxed">

            {student.teacherRemarks}

          </p>

        </div>

        {/* GRADE + DOWNLOAD */}

        <div
          className="
            mt-6
            flex
            items-center
            justify-between
            flex-wrap
            gap-5
          "
        >

          <div
            className="
              bg-gradient-to-r
              from-[#4f46e5]
              via-[#2563eb]
              to-[#06b6d4]
              text-white
              px-10
              py-6
              rounded-[30px]
              shadow-2xl
            "
          >

            <p className="text-lg text-white/80">

              Overall Grade

            </p>

            <h1 className="text-5xl font-black mt-2">

              {student.grade}

            </h1>

          </div>

          <button
            onClick={downloadPDF}
            className="
              bg-gradient-to-r
              from-[#4f46e5]
              via-[#2563eb]
              to-[#06b6d4]
              text-white
              px-10
              py-5
              rounded-[28px]
              font-black
              text-xl
              shadow-2xl
              hover:scale-105
              transition-all
              flex
              items-center
              gap-4
            "
          >

            <Download size={28} />

            Download PDF

          </button>

        </div>

        {/* FOOTER */}

        <div
          className="
            mt-10
            text-center
            text-gray-500
            text-lg
            font-medium
          "
        >

          {settings?.reportFooter ||
            "Powered By EduTrack"}

        </div>

      </div>

    </div>
  );
}

"use client";

import {
  useParams,
  useRouter,
} from "next/navigation";

import {
  useEffect,
  useState,
} from "react";

import Image from "next/image";

import {
  ArrowLeft,
  Save,
  Trash2,
  User,
  Wallet,
  ClipboardCheck,
  Sparkles,
  Camera,
  ShieldCheck,
  Phone,
  BadgeCheck,
} from "lucide-react";

import {
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

import {
  getDownloadURL,
  ref,
  uploadBytes,
} from "firebase/storage";

import {
  db,
  storage,
} from "@/lib/firebase";

export default function StudentPage() {

  const router = useRouter();

  const params = useParams();

  const classId = params.id;

  const studentId = params.studentId;

  const [loading, setLoading] =
    useState(false);

  const [uploading, setUploading] =
    useState(false);

  const [student, setStudent] =
    useState<any>(null);

  // =========================
  // DEFAULT IMAGE
  // =========================

  const defaultImage =
    "https://ui-avatars.com/api/?name=Student&background=4f46e5&color=fff&size=300";

  // =========================
  // FETCH STUDENT
  // =========================

  useEffect(() => {

    const getStudent = async () => {

      try {

        const ref = doc(
          db,
          "classes",
          String(classId),
          "students",
          String(studentId)
        );

        const snap = await getDoc(ref);

        if (snap.exists()) {

          setStudent({
            id: snap.id,
            ...snap.data(),
          });
        }

      } catch (error) {

        console.log(error);

      }
    };

    getStudent();

  }, [classId, studentId]);

  // =========================
  // IMAGE UPLOAD
  // =========================

  const uploadImage = async (
    e: any
  ) => {

    try {

      const file =
        e.target.files[0];

      if (!file) return;

      setUploading(true);

      const storageRef = ref(
        storage,
        `students/${Date.now()}-${file.name}`
      );

      await uploadBytes(
        storageRef,
        file
      );

      const url =
        await getDownloadURL(
          storageRef
        );

      setStudent({
        ...student,
        image: url,
      });

    } catch (error) {

      console.log(error);

      alert(
        "Image Upload Failed"
      );

    } finally {

      setUploading(false);

    }
  };

  // =========================
  // UPDATE STUDENT
  // =========================

  const updateStudent = async () => {

    try {

      setLoading(true);

      await updateDoc(
        doc(
          db,
          "classes",
          String(classId),
          "students",
          String(studentId)
        ),
        {

          image:
            student.image ||
            defaultImage,

          fullName:
            student.fullName,

          fatherName:
            student.fatherName,

          fatherWhatsapp:
            student.fatherWhatsapp,

          personalWhatsapp:
            student.personalWhatsapp,

          rollNumber:
            student.rollNumber,

          monthlyFee:
            Number(
              student.monthlyFee
            ),

          paidFee:
            Number(
              student.paidFee
            ),

          remainingFee:
            Number(
              student.remainingFee
            ),

          feeStatus:
            student.feeStatus,

          attendancePercentage:
            Number(
              student.attendancePercentage
            ),

          presentCount:
            Number(
              student.presentCount
            ),

          absentCount:
            Number(
              student.absentCount
            ),

          homeworkStatus:
            student.homeworkStatus,

          teacherRemarks:
            student.teacherRemarks,

          grade:
            student.grade,
        }
      );

      alert(
        "Student Updated Successfully "
      );

    } catch (error) {

      console.log(error);

      alert(
        "Failed To Update Student"
      );

    } finally {

      setLoading(false);

    }
  };

  // =========================
  // DELETE STUDENT
  // =========================

  const deleteStudent = async () => {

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
          String(studentId)
        )
      );

      alert(
        "Student Deleted"
      );

      router.push(
        `/dashboard/class/${classId}`
      );

    } catch (error) {

      console.log(error);

    }
  };

  // =========================
  // LOADING
  // =========================

  if (!student) {

    return (

      <div
        className="
          min-h-screen
          flex
          items-center
          justify-center
          bg-[#eef4ff]
        "
      >

        <h1 className="text-4xl font-black">

          Loading Student...

        </h1>

      </div>
    );
  }

  return (

    <div className="min-h-screen bg-[#eef4ff]">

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
            w-[400px]
            h-[400px]
            bg-cyan-400/20
            rounded-full
            blur-3xl
          "
        />

        {/* TOP BAR */}

        <div className="flex items-center justify-between relative z-10">

          {/* BACK */}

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
              backdrop-blur-xl
            "
          >

            <ArrowLeft />

          </button>

          {/* TITLE */}

          <div className="text-center">

            <h1
              className="
                text-5xl
                font-black
                text-white
              "
            >

              Student Profile

            </h1>

            <p className="text-white/80 mt-2">

              Premium Student Dashboard 

            </p>
          </div>

          <div className="w-14"></div>
        </div>

        {/* PROFILE CARD */}

        <div className="mt-10 relative z-10">

          <div
            className="
              relative
              overflow-hidden
              rounded-[45px]
              p-[2px]
              bg-gradient-to-r
              from-cyan-400
              via-blue-500
              to-indigo-600
              shadow-[0_25px_80px_rgba(37,99,235,0.45)]
            "
          >

            <div
              className="
                bg-white/10
                backdrop-blur-3xl
                rounded-[43px]
                px-8
                py-10
                relative
              "
            >

              <div
                className="
                  flex
                  flex-col
                  md:flex-row
                  items-center
                  gap-8
                "
              >

                {/* IMAGE */}

                <div className="relative">

                  <Image
                    src={
                      student.image ||
                      defaultImage
                    }
                    alt="student"
                    width={170}
                    height={170}
                    className="
                      w-[170px]
                      h-[170px]
                      rounded-full
                      object-cover
                      border-[6px]
                      border-white
                      shadow-2xl
                    "
                  />

                  {/* CAMERA */}

                  <label
                    className="
                      absolute
                      bottom-2
                      right-2
                      w-14
                      h-14
                      rounded-full
                      bg-gradient-to-r
                      from-indigo-600
                      to-cyan-500
                      flex
                      items-center
                      justify-center
                      text-white
                      cursor-pointer
                      shadow-2xl
                      hover:scale-110
                      transition-all
                      border-4
                      border-white
                    "
                  >

                    <Camera size={24} />

                    <input
                      type="file"
                      hidden
                      accept="image/*"
                      onChange={
                        uploadImage
                      }
                    />
                  </label>

                  {/* LOADING */}

                  {uploading && (

                    <div
                      className="
                        absolute
                        inset-0
                        rounded-full
                        bg-black/60
                        flex
                        items-center
                        justify-center
                        text-white
                        font-black
                      "
                    >

                      Uploading...

                    </div>
                  )}
                </div>

                {/* INFO */}

                <div className="flex-1 text-center md:text-left">

                  <div
                    className="
                      inline-flex
                      items-center
                      gap-2
                      px-5
                      py-2
                      rounded-full
                      bg-white/15
                      text-white
                      font-bold
                      mb-5
                    "
                  >

                    <ShieldCheck size={18} />

                    Verified Student

                  </div>

                  {/* NAME */}

                  <h1
                    className="
                      text-5xl
                      md:text-6xl
                      font-black
                      text-white
                    "
                  >

                    {student.fullName}

                  </h1>

                  {/* TAGS */}

                  <div
                    className="
                      flex
                      flex-wrap
                      gap-4
                      mt-6
                      justify-center
                      md:justify-start
                    "
                  >

                    <TagCard
                      title="Roll No"
                      value={`#${student.rollNumber}`}
                    />

                    <TagCard
                      title="Attendance"
                      value={`${student.attendancePercentage || 0}%`}
                    />

                    <TagCard
                      title="Status"
                      value="Active"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CONTENT */}

      <div className="px-5 -mt-16 relative z-20">

        <div
          className="
            bg-white
            rounded-[40px]
            p-6
            shadow-[0_20px_60px_rgba(0,0,0,0.08)]
          "
        >

          {/* BASIC */}

          <SectionTitle
            icon={
              <User className="text-blue-600" />
            }
            title="Basic Information"
          />

          <div className="grid md:grid-cols-2 gap-5 mt-6">

            <InputBox
              label="Full Name"
              value={student.fullName}
              onChange={(value: any) =>
                setStudent({
                  ...student,
                  fullName: value,
                })
              }
            />

            <InputBox
              label="Father Name"
              value={student.fatherName}
              onChange={(value: any) =>
                setStudent({
                  ...student,
                  fatherName: value,
                })
              }
            />

            <InputBox
              label="Roll Number"
              value={student.rollNumber}
              onChange={(value: any) =>
                setStudent({
                  ...student,
                  rollNumber: value,
                })
              }
            />

            <InputBox
              label="Grade"
              value={student.grade}
              onChange={(value: any) =>
                setStudent({
                  ...student,
                  grade: value,
                })
              }
            />
          </div>

          {/* CONTACT */}

          <div className="mt-12">

            <SectionTitle
              icon={
                <Phone className="text-cyan-600" />
              }
              title="Contact Details"
            />

            <div className="grid md:grid-cols-2 gap-5 mt-6">

              <InputBox
                label="Father WhatsApp"
                value={
                  student.fatherWhatsapp
                }
                onChange={(value: any) =>
                  setStudent({
                    ...student,
                    fatherWhatsapp:
                      value,
                  })
                }
              />

              <InputBox
                label="Personal WhatsApp"
                value={
                  student.personalWhatsapp
                }
                onChange={(value: any) =>
                  setStudent({
                    ...student,
                    personalWhatsapp:
                      value,
                  })
                }
              />
            </div>
          </div>

          {/* FEES */}

          <div className="mt-12">

            <SectionTitle
              icon={
                <Wallet className="text-green-600" />
              }
              title="Fee Information"
            />

            <div className="grid md:grid-cols-3 gap-5 mt-6">

              <InputBox
                label="Monthly Fee"
                type="number"
                value={student.monthlyFee}
                onChange={(value: any) =>
                  setStudent({
                    ...student,
                    monthlyFee:
                      value,
                  })
                }
              />

              <InputBox
                label="Paid Fee"
                type="number"
                value={student.paidFee}
                onChange={(value: any) =>
                  setStudent({
                    ...student,
                    paidFee:
                      value,
                  })
                }
              />

              <InputBox
                label="Remaining Fee"
                type="number"
                value={
                  student.remainingFee
                }
                onChange={(value: any) =>
                  setStudent({
                    ...student,
                    remainingFee:
                      value,
                  })
                }
              />
            </div>
          </div>

          {/* ATTENDANCE */}

          <div className="mt-12">

            <SectionTitle
              icon={
                <ClipboardCheck className="text-indigo-600" />
              }
              title="Attendance Analytics"
            />

            <div className="grid md:grid-cols-3 gap-5 mt-6">

              <InputBox
                label="Attendance %"
                type="number"
                value={
                  student.attendancePercentage
                }
                onChange={(value: any) =>
                  setStudent({
                    ...student,
                    attendancePercentage:
                      value,
                  })
                }
              />

              <InputBox
                label="Present Count"
                type="number"
                value={
                  student.presentCount
                }
                onChange={(value: any) =>
                  setStudent({
                    ...student,
                    presentCount:
                      value,
                  })
                }
              />

              <InputBox
                label="Absent Count"
                type="number"
                value={
                  student.absentCount
                }
                onChange={(value: any) =>
                  setStudent({
                    ...student,
                    absentCount:
                      value,
                  })
                }
              />
            </div>
          </div>

          {/* REMARKS */}

          <div className="mt-12">

            <SectionTitle
              icon={
                <BadgeCheck className="text-purple-600" />
              }
              title="Remarks"
            />

            <div className="mt-6">

              <textarea
                value={
                  student.teacherRemarks || ""
                }
                onChange={(e) =>
                  setStudent({
                    ...student,
                    teacherRemarks:
                      e.target.value,
                  })
                }
                className="
                  w-full
                  min-h-[150px]
                  bg-[#f3f7ff]
                  rounded-3xl
                  p-5
                  outline-none
                  text-lg
                  font-medium
                "
                placeholder="Write remarks..."
              />
            </div>
          </div>

          {/* BUTTONS */}

          <div className="flex gap-4 mt-12">

            {/* SAVE */}

            <button
              onClick={
                updateStudent
              }
              disabled={loading}
              className="
                flex-1
                bg-gradient-to-r
                from-indigo-600
                via-blue-500
                to-cyan-400
                py-5
                rounded-3xl
                text-white
                font-black
                text-lg
                flex
                items-center
                justify-center
                gap-3
                shadow-2xl
                hover:scale-[1.02]
                transition-all
              "
            >

              <Save size={24} />

              {
                loading
                  ? "Saving..."
                  : "Save Changes"
              }

            </button>

            {/* DELETE */}

            <button
              onClick={
                deleteStudent
              }
              className="
                w-20
                rounded-3xl
                bg-red-100
                flex
                items-center
                justify-center
                shadow-lg
              "
            >

              <Trash2 className="text-red-600" />

            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================
// TAG CARD
// =========================

function TagCard({
  title,
  value,
}: any) {

  return (

    <div
      className="
        px-6
        py-3
        rounded-2xl
        bg-white/15
        text-white
        backdrop-blur-xl
      "
    >

      <p className="text-xs text-white/70">

        {title}

      </p>

      <h2 className="text-xl font-black">

        {value}

      </h2>
    </div>
  );
}

// =========================
// SECTION TITLE
// =========================

function SectionTitle({
  icon,
  title,
}: any) {

  return (

    <div className="flex items-center gap-4">

      <div
        className="
          w-14
          h-14
          rounded-3xl
          bg-[#f3f7ff]
          flex
          items-center
          justify-center
        "
      >

        {icon}

      </div>

      <h2 className="text-3xl font-black">

        {title}

      </h2>
    </div>
  );
}

// =========================
// INPUT BOX
// =========================

function InputBox({
  label,
  value,
  onChange,
  type = "text",
}: any) {

  return (

    <div>

      <label
        className="
          text-sm
          font-bold
          text-gray-700
        "
      >

        {label}

      </label>

      <input
        type={type}
        value={value || ""}
        onChange={(e) =>
          onChange(
            e.target.value
          )
        }
        className="
          mt-3
          w-full
          bg-[#f3f7ff]
          rounded-3xl
          px-5
          py-4
          outline-none
          text-lg
          font-semibold
          border-2
          border-transparent
          focus:border-blue-500
          transition-all
        "
      />
    </div>
  );
}

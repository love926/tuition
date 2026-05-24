"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import {
  collection,
  onSnapshot,
} from "firebase/firestore";

import { db } from "@/lib/firebase";

import {
  ChevronRight,
  BookOpen,
  Home,
  Users,
  ClipboardCheck,
  Wallet,
  Settings,
  Bell,
  Menu,
  Search,
  Plus,
  Sparkles,
  GraduationCap,
} from "lucide-react";

export default function ClassesPage() {

  const [classes, setClasses] =
    useState<any[]>([]);

  // TOTAL STUDENTS
  const [totalStudents, setTotalStudents] =
    useState(0);

  useEffect(() => {

    const unsubscribe = onSnapshot(
      collection(db, "classes"),
      (snapshot) => {

        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setClasses(data);

        // TOTAL STUDENTS
        let studentsCount = 0;

        data.forEach((item: any) => {

          studentsCount +=
            Number(item.students) || 0;
        });

        setTotalStudents(studentsCount);
      }
    );

    return () => unsubscribe();

  }, []);

  return (

    <div
      className="
        min-h-screen
        flex
        bg-[#eef3ff]
        overflow-x-hidden
        relative
      "
    >

      {/* BACKGROUND EFFECTS */}

      <div
        className="
          absolute
          top-[-150px]
          right-[-100px]
          w-[400px]
          h-[400px]
          rounded-full
          bg-cyan-300/20
          blur-3xl
        "
      />

      <div
        className="
          absolute
          bottom-[-150px]
          left-[-100px]
          w-[350px]
          h-[350px]
          rounded-full
          bg-indigo-400/20
          blur-3xl
        "
      />

      {/* SIDEBAR */}

      <div
        className="
          hidden
          lg:flex
          w-[290px]
          bg-white/70
          backdrop-blur-2xl
          border-r
          border-white/20
          p-6
          flex-col
          justify-between
          shadow-2xl
          z-20
        "
      >

        <div>

          {/* LOGO */}

          <div className="flex items-center gap-4 mb-14">

            <div
              className="
                w-20
                h-20
                rounded-[30px]
                bg-gradient-to-br
                from-indigo-600
                via-blue-500
                to-cyan-400
                flex
                items-center
                justify-center
                shadow-[0_20px_60px_rgba(79,70,229,0.4)]
              "
            >

              <GraduationCap
                size={38}
                className="text-white"
              />

            </div>

            <div>

              <h1
                className="
                  text-4xl
                  font-black
                  bg-gradient-to-r
                  from-indigo-700
                  to-cyan-500
                  bg-clip-text
                  text-transparent
                "
              >

                EduTrack

              </h1>

              <p className="text-gray-500 mt-1 text-sm">

                Smart Tuition SaaS

              </p>
            </div>
          </div>

          {/* NAVIGATION */}

          <div className="space-y-4">

            <Link
              href="/dashboard"
              className="
                flex
                items-center
                gap-4
                px-5
                py-4
                rounded-[24px]
                text-gray-600
                hover:bg-white
                hover:shadow-lg
                hover:text-indigo-600
                transition-all
                duration-300
                font-semibold
              "
            >

              <Home size={22} />
              Dashboard

            </Link>

            <Link
              href="/dashboard/class"
              className="
                flex
                items-center
                justify-between
                px-5
                py-4
                rounded-[24px]
                bg-gradient-to-r
                from-indigo-600
                to-cyan-500
                text-white
                shadow-[0_20px_60px_rgba(59,130,246,0.35)]
                font-bold
              "
            >

              <div className="flex items-center gap-4">

                <Users size={22} />
                Classes

              </div>

              <div
                className="
                  w-9
                  h-9
                  rounded-xl
                  bg-white/20
                  flex
                  items-center
                  justify-center
                "
              >

                <ChevronRight size={18} />

              </div>
            </Link>

            <Link
              href="/dashboard/attendance"
              className="
                flex
                items-center
                gap-4
                px-5
                py-4
                rounded-[24px]
                text-gray-600
                hover:bg-white
                hover:shadow-lg
                hover:text-indigo-600
                transition-all
                duration-300
                font-semibold
              "
            >

              <ClipboardCheck size={22} />
              Attendance

            </Link>

            <Link
              href="/dashboard/fees"
              className="
                flex
                items-center
                gap-4
                px-5
                py-4
                rounded-[24px]
                text-gray-600
                hover:bg-white
                hover:shadow-lg
                hover:text-indigo-600
                transition-all
                duration-300
                font-semibold
              "
            >

              <Wallet size={22} />
              Fees

            </Link>

            <Link
              href="/dashboard/settings"
              className="
                flex
                items-center
                gap-4
                px-5
                py-4
                rounded-[24px]
                text-gray-600
                hover:bg-white
                hover:shadow-lg
                hover:text-indigo-600
                transition-all
                duration-300
                font-semibold
              "
            >

              <Settings size={22} />
              Settings

            </Link>
          </div>
        </div>

        {/* PRO CARD */}

        <div
          className="
            relative
            overflow-hidden
            rounded-[34px]
            p-7
            bg-gradient-to-br
            from-[#4f46e5]
            via-[#3b82f6]
            to-[#06b6d4]
            text-white
            shadow-[0_25px_80px_rgba(59,130,246,0.4)]
          "
        >

          <div
            className="
              absolute
              top-[-50px]
              right-[-50px]
              w-40
              h-40
              rounded-full
              bg-white/10
            "
          />

          <div className="relative z-10">

            <div className="flex items-center gap-3 mb-5">

              <Sparkles />

              <h2 className="text-xl font-black">
                EduTrack Pro
              </h2>

            </div>

            <p className="text-white/85 text-sm leading-7">

              Manage attendance, fees,
              reports & students beautifully.

            </p>

            <button
              className="
                mt-6
                w-full
                bg-white
                text-indigo-700
                py-4
                rounded-2xl
                font-bold
                shadow-lg
              "
            >

              Upgrade System

            </button>
          </div>
        </div>
      </div>

      {/* MAIN */}

      <div className="flex-1 pb-32 relative z-10">

        {/* HEADER */}

        <div
          className="
            relative
            overflow-hidden
            bg-gradient-to-r
            from-[#4f46e5]
            via-[#3b82f6]
            to-[#06b6d4]
            rounded-b-[50px]
            px-5
            md:px-10
            pt-7
            pb-14
            shadow-[0_20px_80px_rgba(59,130,246,0.35)]
          "
        >

          {/* HEADER TOP */}

          <div
            className="
              flex
              items-center
              justify-between
              relative
              z-10
            "
          >

            <button
              className="
                w-14
                h-14
                rounded-2xl
                bg-white/15
                border
                border-white/20
                backdrop-blur-xl
                flex
                items-center
                justify-center
                text-white
              "
            >

              <Menu />

            </button>

            <div className="text-center">

              <h1 className="text-4xl font-black text-white">
                EduTrack
              </h1>

              <p className="text-white/80 mt-2">

                Tuition Management Dashboard

              </p>
            </div>

            <button
              className="
                relative
                w-14
                h-14
                rounded-2xl
                bg-white/15
                border
                border-white/20
                backdrop-blur-xl
                flex
                items-center
                justify-center
                text-white
              "
            >

              <Bell />

            </button>
          </div>

          {/* SEARCH */}

          <div
            className="
              mt-10
              bg-white/95
              rounded-[28px]
              px-6
              py-5
              flex
              items-center
              gap-4
              shadow-2xl
            "
          >

            <div
              className="
                w-12
                h-12
                rounded-2xl
                bg-indigo-100
                flex
                items-center
                justify-center
              "
            >

              <Search className="text-indigo-600" />

            </div>

            <input
              type="text"
              placeholder="Search your classes..."
              className="
                flex-1
                bg-transparent
                outline-none
                text-lg
                text-gray-700
              "
            />

            <button
              className="
                hidden
                md:flex
                items-center
                gap-2
                bg-gradient-to-r
                from-indigo-600
                to-cyan-500
                text-white
                px-6
                py-3
                rounded-2xl
                font-bold
                shadow-lg
              "
            >

              <Plus size={18} />
              Add Class

            </button>
          </div>
        </div>

        {/* BODY */}

        <div className="px-4 md:px-8 -mt-10">

          {/* STATS */}

          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              gap-5
              mb-8
            "
          >

            {/* TOTAL CLASSES */}

            <div
              className="
                bg-white/90
                rounded-[30px]
                p-6
                shadow-xl
              "
            >

              <p className="text-gray-500 font-medium">
                Total Classes
              </p>

              <h1 className="text-5xl font-black text-gray-800 mt-3">
                {classes.length}
              </h1>
            </div>

            {/* STUDENTS */}

            <div
              className="
                bg-gradient-to-br
                from-orange-400
                to-pink-500
                rounded-[30px]
                p-6
                shadow-xl
                text-white
              "
            >

              <p className="text-white/80">
                Total Students
              </p>

              <h1 className="text-5xl font-black mt-3">
                {totalStudents}
              </h1>
            </div>
          </div>

          {/* TITLE */}

          <div className="mb-7">

            <h1 className="text-4xl font-black text-gray-800">
              My Classes
            </h1>

            <p className="text-gray-500 mt-2">
              Beautifully manage your classes
            </p>

          </div>

          {/* CLASS LIST */}

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-7">

            {classes.map((item) => (

              <div
                key={item.id}
                className="
                  bg-white/80
                  rounded-[38px]
                  p-7
                  shadow-xl
                  hover:shadow-2xl
                  transition-all
                  duration-300
                "
              >

                <div className="flex justify-between">

                  <div className="flex gap-5">

                    <div
                      className="
                        w-24
                        h-24
                        rounded-[30px]
                        bg-gradient-to-br
                        from-indigo-600
                        via-blue-500
                        to-cyan-400
                        flex
                        items-center
                        justify-center
                      "
                    >

                      <BookOpen
                        size={38}
                        className="text-white"
                      />

                    </div>

                    <div>

                      <h2 className="text-3xl font-black text-gray-800">
                        {item.name}
                      </h2>

                      <p className="text-gray-500 mt-2 text-lg">
                        Class Room Management 
                      </p>

                      <div className="flex gap-3 mt-5 flex-wrap">

                        {/* CLASS NAME */}
                        <span
                          className="
                            bg-gradient-to-r
                            from-indigo-100
                            to-cyan-100
                            text-indigo-700
                            px-5
                            py-2
                            rounded-full
                            font-black
                            text-sm
                            shadow-sm
                          "
                        >

                           {item.name}

                        </span>

                        {/* TOTAL STUDENTS */}
                        <span
                          className="
                            bg-gradient-to-r
                            from-orange-100
                            to-pink-100
                            text-orange-700
                            px-5
                            py-2
                            rounded-full
                            font-black
                            text-sm
                            shadow-sm
                          "
                        >

                           {item.students || 0} Students

                        </span>

                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/dashboard/class/${item.id}`}
                  >

                    <button
                      className="
                        w-16
                        h-16
                        rounded-2xl
                        bg-gray-100
                        hover:bg-indigo-100
                        transition-all
                        flex
                        items-center
                        justify-center
                      "
                    >

                      <ChevronRight
                        size={24}
                        className="text-gray-600"
                      />

                    </button>

                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

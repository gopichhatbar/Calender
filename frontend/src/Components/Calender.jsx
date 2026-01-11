import React, { useState, useEffect } from 'react'
import Calendar from 'react-calendar'
import { useFormik } from 'formik';
import * as Yup from 'yup';

export default function Calender() {
  const [openmodel, setOpenModel] = useState(false);
  const [date, setDate] = useState(new Date());
  const [events, setEvents] = useState({});
  const [editId, setEditId] = useState(null);
  const [moreEvents, setMoreEvents] = useState(null);


  const onChange = date => {
    setDate(date);
  }

  const fetchEvents = async () => {
    const res = await fetch("http://localhost:5000/event/allevents");
    const data = await res.json();

    const grouped = {};
    data.forEach((e) => {
      if (!grouped[e.date]) grouped[e.date] = [];
      grouped[e.date].push(e);
    });

    setEvents(grouped);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const validationSchema = Yup.object({
    title: Yup.string().required("title is required"),
    startTime: Yup.string()
      .required("Start time is required"),

    endTime: Yup.string()
      .required("End time is required")
    .min(
      Yup.ref("startTime"),
      "End time must be after start time"
    ),
  })
  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
      startTime: "",
      endTime: "",
    },
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values, { resetForm }) => {
      try {
        const payload = {
          ...values,
          date: date.toISOString().split("T")[0],
        };

        const url = editId
          ? `http://localhost:5000/event/editEvent/${editId}`
          : "http://localhost:5000/event/addevent";

        const method = editId ? "PUT" : "POST";

        await fetch(url, {
          method,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        fetchEvents();
        resetForm();
        setEditId(null);
        setOpenModel(false);
      } catch (err) {
        alert("Something went wrong");
      }
      fetchEvents();
    },
  });
  const handleEdit = (event) => {
    setEditId(event.id);
    setDate(new Date(event.date));
    formik.setValues({
      title: event.title,
      description: event.description || "",
      startTime: event.startTime,
      endTime: event.endTime,
    });
    setOpenModel(true);
  };
  const handlesubmit = (selecteddate) => {
    setDate(selecteddate)
    setOpenModel(true);
  }
  const handleDeleteEvent = async (id) => {
    if (!window.confirm("Delete this event?")) return;

    await fetch(`http://localhost:5000/event/deleteEvent/${id}`, {
      method: "DELETE",
    });

    fetchEvents();
  };
  return (
    <div className="flex justify-center">
      <div className=" rounded-xl bg-white p-4 shadow-lg">
        <Calendar
          onClickDay={handlesubmit}
          onChange={setDate}
          value={date}
          minDate={new Date()}
          tileContent={({ date }) => {
            const key = date.toISOString().split("T")[0];
            const dayEvents = events[key] || [];

            if (dayEvents.length === 0) return null;

            return (
              <div onClick={(e) => e.stopPropagation()}>

                <div className="bg-blue-500 text-white text-[10px] rounded px-1 mt-1 flex justify-between items-center">
                  <span className="truncate">{dayEvents[0].title}</span>

                  <div className="flex gap-1 ml-1">
                    <button
                      onClick={() => handleEdit(dayEvents[0])}
                      className="text-yellow-300"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDeleteEvent(dayEvents[0].id)}
                      className="text-red-300"
                    >
                      ❌
                    </button>
                  </div>
                </div>

                {dayEvents.length > 1 && (
                  <button
                    className="text-[10px] text-blue-600 mt-1"
                    onClick={() => setMoreEvents(key)}
                  >
                    +{dayEvents.length - 1} more
                  </button>
                )}
              </div>
            );
          }}

        />

        {
          moreEvents && (
            <div className="fixed inset-0 bg-black/30 flex justify-center items-center">
              <div className="bg-white p-3 rounded w-72">
                <button
                  className="float-right"
                  onClick={() => setMoreEvents(null)}
                >
                  ❌
                </button>

                {(events[moreEvents] || []).map((event) => (
                  <div key={event.id} className="border p-2 my-1">
                    <p className="text-sm">{event.title}</p>
                    <p className="text-sm">{event.startTime}-{event.endTime}</p>
                    <button onClick={() => handleEdit(event)}>✏️</button>
                    <button onClick={() => handleDeleteEvent(event.id)}>❌</button>
                  </div>
                ))}
              </div>
            </div>
          )
        }
      </div>
      {openmodel && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">

          <div className="bg-white w-[500px] rounded-xl p-6 relative">

            <button
              onClick={() => setOpenModel(false)}
              className="absolute top-3 right-3"
            >
              ✕
            </button>

            <h2 className="font-bold mb-4">
              {editId ? "Edit Event" : "Add Event"} –{" "}
            </h2>

            <form className="space-y-4" onSubmit={formik.handleSubmit}>

              <div>
                <label className="text-cyan-700 font-medium">Title</label>
                <input
                  type="text"
                  className="border-2 border-cyan-600 w-full h-9 rounded-md px-2"
                  name="title"
                  onChange={formik.handleChange}
                  value={formik.values.title}
                />
                <div className="text-sky-700">{formik.errors.title}</div>
              </div>

              <div>
                <label className="text-cyan-700 font-medium">Description</label>
                <input
                  type="text"
                  className="border-2 border-cyan-600 w-full h-9 rounded-md px-2"
                  name="description"
                  onChange={formik.handleChange}
                  value={formik.values.description}
                />
                {/* <div className="text-sky-700">{formik.errors.title}</div> */}

              </div>

              <div>
                <label className="text-cyan-700 font-medium">Start Time</label>
                <input
                  type="time"
                  className="border-2 border-cyan-600 w-full h-9 rounded-md px-2"
                  name="startTime"
                  onChange={formik.handleChange}
                  value={formik.values.startTime}
                />
                <div className="text-sky-700">{formik.errors.startTime}</div>

              </div>

              <div>
                <label className="text-cyan-700 font-medium">End Time</label>
                <input
                  type="time"
                  className="border-2 border-cyan-600 w-full h-9 rounded-md px-2"
                  name="endTime"
                  onChange={formik.handleChange}
                  value={formik.values.endTime}
                />
                <div className="text-sky-700">{formik.errors.endTime  }</div>

              </div>

              <div className="text-center pt-4">
                <button className="bg-cyan-600 text-white px-4 py-2 rounded w-full">
                  {editId ? "Update" : "Save"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  )
}

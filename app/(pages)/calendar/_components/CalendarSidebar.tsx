"use client";

import React, { useState } from "react";

type EventItem = {
  id: number;
  title: string;
  color: string;
  icon: string;
};

type ColorKey =
  | "success"
  | "danger"
  | "info"
  | "primary"
  | "warning"
  | "inverse";

export default function CalendarSidebar() {
  const [events, setEvents] = useState<EventItem[]>([
    {
      id: 1,
      title: "My Event One",
      color: "bg-info",
      icon: "text-info",
    },
    {
      id: 2,
      title: "My Event Two",
      color: "bg-success",
      icon: "text-success",
    },
    {
      id: 3,
      title: "My Event Three",
      color: "bg-danger",
      icon: "text-danger",
    },
    {
      id: 4,
      title: "My Event Four",
      color: "bg-warning",
      icon: "text-warning",
    },
  ]);

  const [removeAfterDrop, setRemoveAfterDrop] =
    useState(false);

  const [showModal, setShowModal] =
    useState(false);

  const [categoryName, setCategoryName] =
    useState("");

  const [categoryColor, setCategoryColor] =
    useState<ColorKey>("success");

  const colorMap: Record<
    ColorKey,
    { bg: string; icon: string }
  > = {
    success: {
      bg: "bg-success",
      icon: "text-success",
    },
    danger: {
      bg: "bg-danger",
      icon: "text-danger",
    },
    info: {
      bg: "bg-info",
      icon: "text-info",
    },
    primary: {
      bg: "bg-primary",
      icon: "text-primary",
    },
    warning: {
      bg: "bg-warning",
      icon: "text-warning",
    },
    inverse: {
      bg: "bg-dark",
      icon: "text-dark",
    },
  };

  const handleDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    item: EventItem
  ) => {
    e.dataTransfer.setData(
      "text/plain",
      JSON.stringify(item)
    );
  };

  const saveCategory = () => {
    if (!categoryName.trim()) return;

    const selected =
      colorMap[categoryColor];

    const newItem: EventItem = {
      id: Date.now(),
      title: categoryName,
      color: selected.bg,
      icon: selected.icon,
    };

    setEvents((prev) => [...prev, newItem]);

    setCategoryName("");
    setCategoryColor("success");
    setShowModal(false);
  };

  return (
    <>
      <div className="col-md-5 col-lg-4 col-xl-3 theiaStickySidebar">
        <div className="card">
          <div className="card-header">
            <h4 className="card-title mb-0">
              Drag & Drop Event
            </h4>
          </div>

          <div className="card-body">
            <div
              id="calendar-events"
              className="mb-3"
            >
              {events.map((item) => (
                <div
                  key={item.id}
                  className="calendar-events"
                  data-classname={item.color}
                  draggable
                  onDragStart={(e) =>
                    handleDragStart(e, item)
                  }
                  style={{
                    cursor: "grab",
                  }}
                >
                  <i
                    className={`fas fa-circle ${item.icon}`}
                  ></i>{" "}
                  {item.title}
                </div>
              ))}
            </div>

            <div className="checkbox mb-3">
              <input
                id="drop-remove"
                type="checkbox"
                checked={removeAfterDrop}
                onChange={(e) =>
                  setRemoveAfterDrop(
                    e.target.checked
                  )
                }
              />

              <label htmlFor="drop-remove">
                Remove after drop
              </label>
            </div>

            <a
              href="#"
              className="btn btn-primary btn-block"
              onClick={(e) => {
                e.preventDefault();
                setShowModal(true);
              }}
            >
              <i className="fas fa-plus"></i>{" "}
              Add Category
            </a>
          </div>
        </div>
      </div>

      {showModal && (
        <>
          <div
            className="modal-backdrop fade show"
            onClick={() =>
              setShowModal(false)
            }
          ></div>

          <div className="modal custom-modal fade show d-block">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h4 className="modal-title">
                    Add Category
                  </h4>

                  <button
                    type="button"
                    className="close"
                    onClick={() =>
                      setShowModal(false)
                    }
                  >
                    &times;
                  </button>
                </div>

                <div className="modal-body">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      saveCategory();
                    }}
                  >
                    <div className="form-group">
                      <label>
                        Category Name
                      </label>

                      <input
                        className="form-control form-white"
                        placeholder="Enter name"
                        type="text"
                        value={categoryName}
                        onChange={(e) =>
                          setCategoryName(
                            e.target.value
                          )
                        }
                      />
                    </div>

                    <div className="form-group">
                      <label>
                        Choose Category
                        Color
                      </label>

                      <select
                        className="form-control form-white"
                        value={categoryColor}
                        onChange={(e) =>
                          setCategoryColor(
                            e.target
                              .value as ColorKey
                          )
                        }
                      >
                        <option value="success">
                          Success
                        </option>
                        <option value="danger">
                          Danger
                        </option>
                        <option value="info">
                          Info
                        </option>
                        <option value="primary">
                          Primary
                        </option>
                        <option value="warning">
                          Warning
                        </option>
                        <option value="inverse">
                          Inverse
                        </option>
                      </select>
                    </div>

                    <div className="submit-section text-center">
                      <button
                        type="submit"
                        className="btn btn-primary save-category submit-btn"
                      >
                        Save
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
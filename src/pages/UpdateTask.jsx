
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Radio, Checkbox, Select, Row, Col, Flex } from "antd";
import ColorSelector from "../components/ColorSelector";
import { toast } from "sonner";

const { Option } = Select;

const UpdateTask = () => {
  const { slug } = useParams(); // task id from route
  const navigate = useNavigate();
  const API = import.meta.env.VITE_API_URL;

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Not-Completed");
  const [color, setColor] = useState("");
  const [frequency, setFrequency] = useState("Daily");
  const [days, setDays] = useState([]);
  const [repeat, setRepeat] = useState("Every Day");
  const [tag, setTag] = useState("");

  /* ---------------- FETCH TASK DATA ---------------- */
useEffect(() => {
  if (!slug) return;

  const fetchTask = async () => {
    try {
      const { data } = await axios.get(
        `${API}/api/tasks/single-task/${slug}`
      );

      if (data?.success) {
        const task = data.task;

        setName(task.name);
        setDescription(task.description);
        setStatus(task.status);
        setColor(task.color);
        setFrequency(task.frequency);
        setDays(task.days || []);
        setRepeat(task.repeat);
        setTag(task.tag);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to load task");
    }
  };

  fetchTask();
}, [slug]);


  /* ---------------- UPDATE HANDLER ---------------- */
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
    await axios.put(
      `${API}/api/tasks/update-task/${slug}`,
      
      { name, description, status,cardColor: color, frequency, days, repeat, tag },
      { withCredentials: true } // keep for auth
    );

    toast.success("Task updated successfully");
    navigate("/dashboard/tasks");
  } catch (error) {
    console.log(error);
    toast.error("Update failed: " + (error.response?.data?.message || ""));
  }
  };

  return (
    <div>
      <form onSubmit={handleUpdate}>
        <div className="bg-white w-full p-3 rounded-xl">
          <input
            className="outline-none border-b border-gray-400 w-full"
            type="text"
            placeholder="Name Your Task"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="bg-white w-full p-3 rounded-xl">
          <input
            className="outline-none border-b border-gray-400 w-full"
            type="text"
            placeholder="Describe Your Task"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        {/* STATUS */}
        <div className="bg-white w-full p-3 rounded-xl">
          <h1>Status</h1>
          <Flex vertical gap="middle">
            <Radio.Group
              options={[
                { label: "Completed", value: "Completed" },
                { label: "Not Completed", value: "Not-Completed" },
              ]}
              optionType="button"
              buttonStyle="solid"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            />
          </Flex>
        </div>

        {/* COLOR */}
        <h1 className="font-bold">Card Color</h1>
        <ColorSelector selectedColor={color} onChange={setColor} />

        {/* REPEAT */}
        <div className="p-4 my-4 rounded-xl shadow-md bg-gray-100">
          <h1 className="font-semibold">Repeat</h1>

          <Flex vertical gap="middle">
            <Radio.Group
              options={[
                { label: "Daily", value: "Daily" },
                { label: "Weekly", value: "Weekly" },
              ]}
              optionType="button"
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
            />
          </Flex>

          <Checkbox.Group
            value={days}
            onChange={(checked) => setDays(checked)}
            style={{ width: "100%" }}
          >
            <Row>
              {["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map(day => (
                <Col span={8} key={day}>
                  <Checkbox value={day}>{day.slice(0,3)}</Checkbox>
                </Col>
              ))}
            </Row>
          </Checkbox.Group>

          <Select
            className="w-96"
            value={repeat}
            onChange={setRepeat}
          >
            <Option value="Every Day">Every Day</Option>
            <Option value="Every Week">Every Week</Option>
            <Option value="Every Month">Every Month</Option>
          </Select>
        </div>

        <div className="bg-white w-full p-3 rounded-xl">
          <input
            className="outline-none border-b border-gray-400 w-full"
            type="text"
            placeholder="Tag"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="font-semibold text-xl shadow-md bg-green-500 rounded-xl p-3"
        >
          Update Task
        </button>
      </form>
    </div>
  );
};

export default UpdateTask;

import React from "react";
import "./styles.css";
import { useState, useMemo } from "react";

export default function WordCounter() {
  const [input, setInput] = useState("");

  function handleChange(e) {
    setInput(e.target.value);
  }
  const getWordList = (list) => {
    let temp = new Map();
    for (let i = 0; i < list.length; i++) {
      if (temp.has(list[i])) {
        let curr = temp.get(list[i]);
        temp.set(list[i], curr + 1);
      } else {
        temp.set(list[i], 1);
      }
    }
    //   console.log(temp);
    return temp;
  };

  const wordMap = useMemo(() => {
    let list = input
      .toLowerCase()
      .replace(/[^a-z\s]/g, "")
      .split(/\s+/)
      .filter(Boolean);

    return getWordList(list);
  }, [input]);

  function renderList() {
    // let list = input.split(" ");
    // list = list.map((element) => {
    //   return element.toLowerCase();
    // });
    // const regex = /^[A-Za-z]*$/;
    // list = [...list].filter((element, index) => {
    //   return regex.test(element) && element !== "";
    // });

    const temp = [];
    wordMap.forEach((value, key) => {
      temp.push(
        <li key={key} className="list-item">
          <span role="word">{key}</span> <span role="count">{value}</span>
        </li>,
      );
    });
    return temp;
  }

  return (
    <div>
      <h3>Word Counter</h3>
      <div>
        <input
          type="text"
          className="input-box"
          value={input}
          onChange={(e) => handleChange(e)}
        />
      </div>
      Word List
      <ul className="word-list">{renderList()}</ul>
    </div>
  );
}

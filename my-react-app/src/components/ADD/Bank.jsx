import React, { useState, useEffect, useMemo } from "react";
import Icon from '../common/Icon.jsx';
import axios from "../../utils/adminApi.js";
import "./Bank.css";
import Globals from '../../global.js';
import Spinner from '../common/Spinner.jsx';
import AdminLayout from './AdminLayout.jsx';
import { TRACKS, TRACK_KEYS, MEDICAL, specialtiesOf } from '../../utils/tracks.js';

const Bank = () => {
  const [allQuestions, setAllQuestions] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  // The visible list is derived from the bank and the search box. It used to be
  // copied into its own state by an effect, which re-rendered the page twice per
  // keystroke and tripped React's update-depth guard (error #185) on fast typing.
  const questions = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return allQuestions;
    return allQuestions.filter((q) => q.question_text.toLowerCase().includes(term));
  }, [allQuestions, searchTerm]);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [formData, setFormData] = useState({
    question_text: "",
    option1: "",
    option2: "",
    option3: "",
    option4: "",
    question_type: "",
    correct_option: "",
    source: "",
    // null until the explanation has been fetched for the row being edited.
    // /api/all-questions omits the column (it is ~1 KB a row), so it is loaded
    // separately on edit — and while it is null the save omits the field
    // entirely rather than posting an empty string that would wipe it.
    explanation: null
  });
  const [loading, setLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState("");
  // Option numbers (1-4) the admin marked as a different answer, not a correction.
  const [replacedOptions, setReplacedOptions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0); // Track current question index
  // Which bank is being browsed. /api/all-questions serves one track per
  // request, so switching this refetches rather than filtering client-side —
  // the two banks are never loaded into the same list.
  const [activeTrack, setActiveTrack] = useState(MEDICAL);

  // The specialties offered when editing are the ones belonging to the bank
  // being browsed; the server re-files the row by whichever is chosen.
  const questionTypes = specialtiesOf(activeTrack);

  useEffect(() => {
    fetchQuestions(activeTrack);
  }, [activeTrack]);

  const fetchQuestions = async (track) => {
    setLoading(true);
    try {
      const response = await axios.get(`${Globals.URL}/api/all-questions?track=${encodeURIComponent(track)}`);
      setAllQuestions(response.data.questions);
      setCurrentIndex(0);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching questions:", error);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const startEditing = (question) => {
    setEditingQuestion(question.id);
    setReplacedOptions([]);
    setFormData({
      question_text: question.question_text,
      option1: question.option1,
      option2: question.option2,
      option3: question.option3,
      option4: question.option4,
      question_type: question.question_type || "",
      correct_option: question.correct_option,
      source: question.source || "",
      explanation: null
    });

    // GET /questions/:id is SELECT *, so it carries the explanation the list
    // endpoint leaves out. On failure the field stays null and the save leaves
    // the stored explanation untouched.
    axios
      .get(`${Globals.URL}/questions/${question.id}`)
      .then((res) => {
        const loaded = res.data?.question?.explanation ?? "";
        setFormData((prev) => (prev.explanation === null ? { ...prev, explanation: loaded } : prev));
      })
      .catch((error) => console.error("Error fetching question explanation:", error));
  };

  const cancelEditing = () => {
    setEditingQuestion(null);
    setFormData({
      question_text: "",
      option1: "",
      option2: "",
      option3: "",
      option4: "",
      question_type: "",
      correct_option: "",
      source: "",
      explanation: null
    });
  };

  const saveQuestion = async () => {
    try {
      const payload = { ...formData };
      // Never send the key when the current value could not be read — the
      // backend leaves the column alone when the field is absent.
      if (payload.explanation === null) delete payload.explanation;
      const original = allQuestions.find((q) => q.id === editingQuestion);
      payload.replaced_options = replacedOptions.filter((n) => isNewOptionText(original, n));
      const response = await axios.put(
        `${Globals.URL}/questions/${editingQuestion}`,
        payload
      );
      setAllQuestions((prev) =>
        prev.map((q) => (q.id === editingQuestion ? response.data.question : q))
      );
      cancelEditing();
      const saved = response.data.savedAnswers;
      const note = saved && (saved.renamed || saved.keptOldText)
        ? ` Saved answers: ${saved.renamed} renamed, ${saved.keptOldText} kept the old text.`
        : "";
      setSuccessMessage(`Question updated successfully!${note}`);
      setTimeout(() => setSuccessMessage(""), note ? 8000 : 3000);
    } catch (error) {
      console.error("Error updating question:", error);
      window.alert(error.response?.data?.message || "The question was not saved.");
    }
  };

  // True when option n now holds a text that none of the stored options had.
  const isNewOptionText = (original, n) =>
    !!original && ![original.option1, original.option2, original.option3, original.option4]
      .includes(formData[`option${n}`]);

  const toggleReplaced = (n) =>
    setReplacedOptions((prev) => (prev.includes(n) ? prev.filter((x) => x !== n) : [...prev, n]));

  // A saved edit can make the open question drop out of the filtered list, so
  // the position is clamped instead of trusted.
  const safeIndex = Math.min(currentIndex, Math.max(questions.length - 1, 0));

  const goToNext = () => {
    if (safeIndex < questions.length - 1) {
      setCurrentIndex(safeIndex + 1);
    }
  };

  const goToPrev = () => {
    if (safeIndex > 0) {
      setCurrentIndex(safeIndex - 1);
    }
  };

  const currentQuestion = questions[safeIndex];

  return (
    <AdminLayout bare>
    <div className="app-container">
      <h1 className="title">Question Bank</h1>

      {/* Bank switcher — the two tracks are separate question banks, browsed
          one at a time so an edit can never be applied to the wrong one. */}
      <div className="bank-track-switch" role="tablist" aria-label="Study track">
        {TRACK_KEYS.map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={activeTrack === key}
            className={`bank-track-btn${activeTrack === key ? ' is-active' : ''}`}
            onClick={() => {
              if (activeTrack === key) return;
              cancelEditing();
              setSearchTerm('');
              setCurrentIndex(0);
              setActiveTrack(key);
            }}
          >
            {TRACKS[key].label.en}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading-screen">
          <Spinner size="lg" />
          <p>Loading questions, please wait...</p>
        </div>
      ) : (
        <>
          {successMessage && (
            <div className="success-message">{successMessage}</div>
          )}
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentIndex(0); // a new search starts at the first match
              }}
              className="search-input"
            />
          </div>

          <div className="question-list">
            {questions.length === 0 ? (
              <p>
                {searchTerm.trim()
                  ? 'No questions match your search.'
                  : `The ${TRACKS[activeTrack].label.en} bank has no questions yet. Add them from "Add Question".`}
              </p>
            ) : (
              <div className="card-wrapper">
                {/* Main Question Card */}
                <div className="question-card">
                  {editingQuestion === currentQuestion?.id ? (
                    <div className="edit-form">
                      <div className="form-group">
                        <label>Question Text:</label>
                        <textarea
                          name="question_text"
                          value={formData.question_text}
                          onChange={handleInputChange}
                          rows="3"
                        />
                      </div>
                      <div className="form-group">
                        <label>Options:</label>
                        {[1, 2, 3, 4].map((n) => (
                          <React.Fragment key={n}>
                            <input
                              name={`option${n}`}
                              value={formData[`option${n}`]}
                              onChange={handleInputChange}
                            />
                            {isNewOptionText(currentQuestion, n) && (
                              <label className="replaced-option">
                                <input
                                  type="checkbox"
                                  checked={replacedOptions.includes(n)}
                                  onChange={() => toggleReplaced(n)}
                                />
                                Different answer, not a correction (students who picked the old one keep it)
                              </label>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                      <div className="form-group">
                        <label>Question Type:</label>
                        <select
                          name="question_type"
                          value={formData.question_type}
                          onChange={handleInputChange}
                        >
                          <option value="">Select Type</option>
                          {questionTypes.map((type) => (
                            <option key={type.key} value={type.key}>
                              {type.key} — {type.label.en}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Correct Answer:</label>
                        <select
                          name="correct_option"
                          value={formData.correct_option}
                          onChange={handleInputChange}
                        >
                          <option value="">Select Correct Option</option>
                          {[formData.option1, formData.option2, formData.option3, formData.option4].map((opt, idx) => (
                            <option key={idx} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Source:</label>
                        <input
                          type="text"
                          name="source"
                          value={formData.source}
                          onChange={handleInputChange}
                          placeholder="e.g., NBME, UWorld, Kaplan..."
                        />
                      </div>
                      <div className="form-group">
                        <label>Explanation:</label>
                        <textarea
                          name="explanation"
                          rows={10}
                          value={formData.explanation ?? ""}
                          onChange={handleInputChange}
                          disabled={formData.explanation === null}
                          placeholder={
                            formData.explanation === null
                              ? "Loading the stored explanation…"
                              : "**Core Concept:** …\n\n**Clinical Presentation:**\n- …"
                          }
                        />
                      </div>
                      <div className="button-group">
                        <button className="quiz-button" onClick={saveQuestion}>
                          Save
                        </button>
                        <button
                          className="analysis-button"
                          onClick={cancelEditing}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="question-text">{currentQuestion.question_text}</p>
                      <div className="options">
                        <p>1. {currentQuestion.option1}</p>
                        <p>2. {currentQuestion.option2}</p>
                        <p>3. {currentQuestion.option3}</p>
                        <p>4. {currentQuestion.option4}</p>
                      </div>
                      <p className="correct-answer">
                        <strong>Answer:</strong> {currentQuestion.correct_option}
                      </p>
                      <p className="question-type">
                        <strong>Type:</strong> {currentQuestion.question_type || "N/A"}
                      </p>
                      <p className="question-source">
                        <strong>Source:</strong> {currentQuestion.source || "N/A"}
                      </p>
                      <button
                        className="quiz-button"
                        onClick={() => startEditing(currentQuestion)}
                      >
                        Edit
                      </button>
                    </>
                  )}
                </div>
                <div className="navigation-buttons">
                  <button
                    className="quiz-button"
                    disabled={safeIndex === 0}
                    onClick={goToPrev}
                  >
                    Previous
                  </button>
                  <span>{safeIndex + 1} / {questions.length}</span>
                  <button
                    className="quiz-button"
                    disabled={safeIndex === questions.length - 1}
                    onClick={goToNext}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
    </AdminLayout>
  );
};

export default Bank;
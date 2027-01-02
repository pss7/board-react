import { Link, useNavigate } from "react-router-dom";
import Main from "../components/layout/Main";
import { useState } from "react";
import { createBoard } from "../api/boardApi";

export default function BoardCreatePage() {

  /* 페이지 이동 */
  const navigate = useNavigate();

  /* 상태관리 */
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    content: ""
  });
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  /* 첨부파일 선택 */
  function handleFileChange(e) {
    const selectedFiles = Array.from(e.target.files);

    /* 파일당 최대 용량: 10MB */
    const maxFileSize = 10 * 1024 * 1024;

    /* 허용할 파일 확장자 */
    const allowedExtensions = [
      "jpg",
      "jpeg",
      "png",
      "pdf",
      "docx",
      "xlsx"
    ];

    /* 파일 크기 및 확장자 검사 */
    const validFiles = selectedFiles.filter(function (file) {
      const extension = file.name.split(".").pop().toLowerCase();

      return (
        file.size <= maxFileSize &&
        allowedExtensions.includes(extension)
      );
    });

    /* 유효하지 않은 파일 안내 */
    if (validFiles.length < selectedFiles.length) {
      alert("허용되지 않는 파일 형식이거나 10MB를 초과한 파일이 있습니다.");
    }

    /* 추가 가능한 파일 개수 */
    const availableCount = 5 - files.length;

    if (availableCount <= 0) {
      alert("첨부파일은 최대 5개까지 첨부할 수 있습니다.");
      e.target.value = "";
      return;
    }

    /* 추가 가능한 개수만큼 선택 */
    const filesToAdd = validFiles.slice(0, availableCount);

    if (validFiles.length > availableCount) {
      alert("첨부파일은 최대 5개까지 첨부할 수 있습니다.");
    }

    /* 파일 상태 업데이트 */
    setFiles(function (prev) {
      return [
        ...prev,
        ...filesToAdd
      ];
    });

    /* 동일한 파일 재선택 가능하도록 초기화 */
    e.target.value = "";
  }

  /* 첨부파일 삭제 */
  function handleFileRemove(index) {

    const updatedFiles = files.filter(function (file, i) {
      return i !== index;
    });

    setFiles(updatedFiles);

  }

  /* 유효성 검사 */
  function validateForm(data) {

    const newErrors = {};

    if (!data.title.trim()) {
      newErrors.title = "제목을 입력해주세요.";
    }

    if (!data.author.trim()) {
      newErrors.author = "작성자를 입력해주세요.";
    }

    if (!data.content.trim()) {
      newErrors.content = "내용을 입력해주세요.";
    }

    return newErrors;

  }

  /* 입력값 변경 및 실시간 유효성 검사 */
  function handleChange(e) {

    const { name, value } = e.target;

    const updatedData = {
      ...formData,
      [name]: value
    };

    setFormData(updatedData);

    if (Object.hasOwn(errors, name)) {

      const newErrors = validateForm(updatedData);

      setErrors(function (prev) {
        return {
          ...prev,
          [name]: newErrors[name] || ""
        };
      });

    }

  }

  /* 포커스 해제 시 유효성 검사 */
  function handleBlur(e) {

    const { name } = e.target;

    const newErrors = validateForm(formData);

    setErrors(function (prev) {
      return {
        ...prev,
        [name]: newErrors[name] || ""
      };
    });

  }

  /* 게시글 등록 */
  async function handleSubmit(e) {

    e.preventDefault();

    if (submitting) {
      return;
    }

    const newErrors = validateForm(formData);

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {

      setSubmitting(true);

      const result = await createBoard({
        title: formData.title.trim(),
        author: formData.author.trim(),
        content: formData.content.trim(),
        files: files
      });

      alert(result.message);
      navigate("/board-list");

    } catch (error) {

      console.error(error);
      alert(error.message);

    } finally {

      setSubmitting(false);

    }

  }

  return (
    <Main>

      <div className="contentBox">

        <div className="boardBox">
          <div className="container">
            <h1>게시글 등록</h1>

            {/* 게시글 등록 폼 */}
            <div className="formWrap">
              <form id="boardCreateForm" onSubmit={handleSubmit}>

                {/* 제목 */}
                <div className="formItem">
                  <label htmlFor="title">제목</label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="제목을 입력해주세요."
                  />

                  {
                    errors.title && (
                      <p className="errorMessage">
                        {errors.title}
                      </p>
                    )
                  }

                </div>

                {/* 작성자 */}
                <div className="formItem">
                  <label htmlFor="author">작성자</label>
                  <input
                    type="text"
                    id="author"
                    name="author"
                    value={formData.author}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="작성자를 입력해주세요."
                  />

                  {
                    errors.author && (
                      <p className="errorMessage">
                        {errors.author}
                      </p>
                    )
                  }

                </div>

                {/* 내용 */}
                <div className="formItem">
                  <label htmlFor="content">내용</label>
                  <textarea
                    id="content"
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="내용을 입력해주세요."
                    rows="10"
                  />

                  {
                    errors.content && (
                      <p className="errorMessage">
                        {errors.content}
                      </p>
                    )
                  }

                </div>

                {/* 첨부파일 */}
                <div className="formItem">
                  <label htmlFor="files">첨부파일</label>

                  <div className="fileUploadBox">
                    <input
                      type="file"
                      id="files"
                      name="files"
                      className="blind"
                      multiple
                      accept=".jpg,.jpeg,.png,.pdf,.docx,.xlsx"
                      onChange={handleFileChange}
                    />

                    <label htmlFor="files" className="fileSelectBtn">
                      파일 선택
                    </label>

                    <span className="fileGuide">
                      {
                        files.length > 0
                          ? files.map(function (file) {
                            return file.name;
                          }).join(", ")
                          : "선택된 파일 없음"
                      }
                    </span>

                  </div>

                  <p className="fileInfo">최대 5개, 파일당 10MB</p>

                  {/* 선택한 첨부파일 목록 */}
                  <ul className="fileList">
                    {
                      files.map(function (file, index) {
                        return (
                          <li key={`${file.name}-${index}`}>
                            <span>{file.name}</span>
                            <button
                              type="button"
                              onClick={function () {
                                handleFileRemove(index);
                              }}
                            >
                              삭제
                            </button>
                          </li>
                        );
                      })
                    }
                  </ul>

                </div>

              </form>
            </div>

            {/* 하단 버튼 */}
            <div className="formBtnBox">
              <Link to="/board-list" className="btn secondaryBtn">
                목록
              </Link>

              <button
                type="submit"
                className="btn"
                form="boardCreateForm"
                disabled={submitting}
              >
                {submitting ? "등록중" : "등록"}
              </button>
            </div>

          </div>
        </div>

      </div>

    </Main>
  );

}
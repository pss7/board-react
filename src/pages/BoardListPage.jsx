import { Link, useSearchParams } from "react-router-dom";
import Main from "../components/layout/Main";
import { useEffect, useState } from "react";
import { getBoards } from "../api/boardApi";

export default function BoardListPage() {

  /* URL 파라미터 */
  const [searchParams, setSearchParams] = useSearchParams();
  const sort = searchParams.get("sort") || "all";
  const keyword = searchParams.get("keyword") || "";
  const currentPage = Number(searchParams.get("page")) || 1;

  /* 상태관리 */
  const [boardData, setBoardData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState(keyword);

  /* 페이지네이션 */
  const pageSize = 10;

  /* 전체 페이지 수 */
  const totalPages = Math.ceil(boardData.length / pageSize);

  /* 게시글 시작 위치 */
  const startIndex = (currentPage - 1) * pageSize;

  /* 현재 페이지 게시글 */
  const currentPosts = boardData.slice(startIndex, startIndex + pageSize);

  /* 페이지 번호 배열 */
  const pageNumbers = [];

  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  /* 페이지 변경 */
  function handlePageChange(page) {
    setSearchParams({
      sort: sort,
      keyword: keyword,
      page: page
    });
  }

  /* 이전 페이지 */
  function handlePrevPage() {
    if (currentPage > 1) {
      handlePageChange(currentPage - 1);
    }
  }

  /* 다음 페이지 */
  function handleNextPage() {
    if (currentPage < totalPages) {
      handlePageChange(currentPage + 1);
    }
  }

  /* 정렬 변경 */
  function handleSort(e) {
    setSearchParams({ sort: e.currentTarget.value });
  }

  /* 검색어 입력 */
  function handleSearch(e) {
    setSearch(e.currentTarget.value);
  }

  /* 검색 실행 */
  function handleSearchSubmit(e) {
    e.preventDefault();

    setSearchParams({
      sort: sort,
      keyword: search.trim()
    });
  }

  /* 게시글 목록 조회 */
  useEffect(function () {

    async function fetchBoard() {

      try {

        setLoading(true);
        setError("");

        const result = await getBoards(sort, keyword);
        setBoardData(result.posts);

      } catch (error) {

        console.error(error);
        alert(error.message);

      } finally {

        setLoading(false);

      }

    }

    fetchBoard();

  }, [sort, keyword]);

  return (
    <Main>

      <div className="contentBox">

        <div className="boardBox">
          <div className="container">

            <h1>게시판</h1>

            {/* 게시글 검색 */}
            <form className="boardSearchBox" onSubmit={handleSearchSubmit}>
              <input
                type="text"
                name="search"
                value={search}
                onChange={handleSearch}
                placeholder="게시글 제목을 검색하세요."
              />
              <button type="submit">검색</button>
            </form>

            {/* 게시글 정렬 */}
            <div className="boardSortBox">
              <button
                type="button"
                value="all"
                onClick={handleSort}
                className={sort === "all" && "active"}
              >전체</button>
              <button
                type="button"
                value="latest"
                onClick={handleSort}
                className={sort === "latest" && "active"}
              >최신순</button>
              <button
                type="button"
                value="oldest"
                onClick={handleSort}
                className={sort === "oldest" && "active"}
              >오래된 순</button>
            </div>

            {/* 게시글 목록 */}
            <div className="boardListBox">
              <table className="boardTable">
                <thead>
                  <tr>
                    <th>번호</th>
                    <th>제목</th>
                    <th>작성자</th>
                    <th>작성일</th>
                  </tr>
                </thead>

                <tbody>
                  {
                    loading ? (
                      <tr>
                        <td colSpan="4">로딩중</td>
                      </tr>
                    ) : error ? (
                      <tr>
                        <td colSpan="4">{error}</td>
                      </tr>
                    ) : boardData.length > 0 ? (

                      currentPosts.map(function (data) {
                        return (
                          <tr key={data.id}>
                            <td>
                              {data.id}
                            </td>
                            <td>
                              <Link to={`/board-detail/${data.id}`}>
                                {data.title}
                              </Link>
                            </td>
                            <td>
                              {data.author}
                            </td>
                            <td>
                              {data.createdAt
                                ? new Date(data.createdAt).toLocaleDateString("ko-KR").replace(/\.$/, "")
                                : "_"}
                            </td>
                          </tr>
                        )
                      })

                    ) : (
                      <tr>
                        <td colSpan="4">
                          등록된 게시글이 없습니다.
                        </td>
                      </tr>
                    )
                  }

                </tbody>
              </table>
            </div>

            {/* 페이지네이션 */}
            <div className="boardPagination">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={handlePrevPage}
              >
                이전
              </button>

              {
                pageNumbers.map(function (page) {
                  return (
                    <button
                      key={page}
                      type="button"
                      className={currentPage === page ? "active" : ""}
                      onClick={function () {
                        handlePageChange(page);
                      }}
                    >
                      {page}
                    </button>
                  );
                })
              }

              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={handleNextPage}
              >
                다음
              </button>
            </div>

            {/* 하단 버튼 */}
            <div className="boardBtnBox">
              <Link to="/board-create" className="btn">
                글쓰기
              </Link>
            </div>

          </div>
        </div>
      </div>

    </Main >
  );

}
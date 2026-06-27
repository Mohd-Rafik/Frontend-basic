import React from "react";
import { Button } from "react-bootstrap";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Pagination({
    page,
    totalPages,
    onPageChange,
    type = "dots" // dots | simple
}) {

    const getDotPages = () => {
        const pages = [];

        if (totalPages <= 7) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
        } else {
            pages.push(1);

            if (page > 3) pages.push("...");

            const start = Math.max(2, page - 1);
            const end = Math.min(totalPages - 1, page + 1);

            for (let i = start; i <= end; i++) pages.push(i);

            if (page < totalPages - 2) pages.push("...");

            pages.push(totalPages);
        }

        return pages;
    };

    const renderPages = () => {
        if (type === "simple") {
            return Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Button
                    key={p}
                    size="sm"
                    variant={page === p ? "primary" : "outline-primary"}
                    onClick={() => onPageChange(p)}
                >
                    {p}
                </Button>
            ));
        }

        return getDotPages().map((p, i) =>
            p === "..." ? (
                <span key={i} className="px-2 text-muted">...</span>
            ) : (
                <Button
                    key={i}
                    size="sm"
                    variant={page === p ? "primary" : "outline-primary"}
                    onClick={() => onPageChange(p)}
                >
                    {p}
                </Button>
            )
        );
    };

    return (
        <div className="d-flex justify-content-center align-items-center gap-2 mt-3 flex-wrap">

            {/* PREV */}
            <Button
                size="sm"
                disabled={page === 1}
                onClick={() => onPageChange(page - 1)}
            >
                <FaChevronLeft />
            </Button>

            {/* PAGES */}
            {renderPages()}

            {/* NEXT */}
            <Button
                size="sm"
                disabled={page === totalPages}
                onClick={() => onPageChange(page + 1)}
            >
                <FaChevronRight />
            </Button>

        </div>
    );
}
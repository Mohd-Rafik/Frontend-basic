export default function StepIndicator({ currentStep, steps }) {
    return (
        <div className="mb-8">
            <div className="flex items-center justify-between gap-3 mb-4">
                {steps.map((label, index) => {
                    const isActive = index === currentStep;
                    const isCompleted = index < currentStep;
                    return (
                        <div key={label} className="flex-1 min-w-0">
                            <div className="flex items-center gap-3">
                                <div
                                    className={`h-10 w-10 rounded-full flex items-center justify-center text-sm font-semibold ${isCompleted
                                            ? "bg-blue-600 text-white"
                                            : isActive
                                                ? "bg-blue-100 text-blue-700 border border-blue-300"
                                                : "bg-gray-100 text-gray-500 border border-gray-200"
                                        }`}
                                >
                                    {isCompleted ? "✓" : index + 1}
                                </div>
                                <div className="truncate text-sm font-medium">
                                    <span className={`block ${isActive ? "text-gray-900" : "text-gray-500"}`}>
                                        {label}
                                    </span>
                                </div>
                            </div>
                            {index < steps.length - 1 && (
                                <div className="h-1 bg-gray-200 rounded-full mt-3">
                                    <div
                                        className={`h-1 rounded-full ${index < currentStep ? "bg-blue-600" : "bg-gray-200"
                                            }`}
                                        style={{ width: index < currentStep ? "100%" : "0%" }}
                                    />
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

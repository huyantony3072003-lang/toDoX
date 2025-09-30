import React from "react";
import { Card } from "./ui/card";
import { Circle } from "lucide-react";

const TaskEmptyState = ({ filter }) => {
    return <div>
        <Card
        className= "p-8 text-center border-0 bg-gradient-card shadow-custom-md"
        >

            <div>
                <Circle
                className="size-12 mx-auto text-muted-foreground"
                />
                <div>
                    <h3 className="font-medium text-foreground">
                        {
                            filter === 'active' ?
                            "Không có nhiệm vụ hoạt động":
                            filter === 'complete' ?
                            "Chưa có nhiệm vụ hoàn thành":
                            "Chưa có nhiệm vụ nào"
                        }
                    </h3>

                    <p className="text-sm text-muted-foreground">
                        {filter === 'all' ? "Hãy thêm nhiệm vụ mới để bắt đầu công việc của bạn" :
                        `Chuyển sang "tất cả" để thêm nhiệm vụ ${filter === 'active' ? 'Đã hoàn thành' : 'Đang hoạt động'}`}
                    </p>
                </div>

            </div>

        </Card>
    </div>
};

export default TaskEmptyState;
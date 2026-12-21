window.COMPACT = {
  "24-1": {
    "n": 24,
    "level": 1,
    "required": 1,
    "steps": 7,
    "tools": 35,
    "delivered": 0,
    "actions": [
      {
        "name": "抓取并放入目标框",
        "object": "黄色 19 号",
        "result": "未能提起零件",
        "step": 2,
        "track": "T03",
        "code": "LIFT_FAILED",
        "frames": 280,
        "seconds": 9.2833
      },
      {
        "name": "抓取并放入目标框",
        "object": "黄色 19 号",
        "result": "未能提起零件",
        "step": 4,
        "track": "T03",
        "code": "LIFT_FAILED",
        "frames": 280,
        "seconds": 9.2833
      }
    ],
    "timeline": [
      {
        "step": 1,
        "tool": "execute_skill",
        "skill": "SurveyScene",
        "ok": true,
        "code": "OK",
        "primitives": [
          "start_camera",
          "capture_rgbd",
          "segment_objects",
          "estimate_pose",
          "analyze_occlusion"
        ],
        "action": null
      },
      {
        "step": 2,
        "tool": "execute_skill",
        "skill": "PickOrExpose",
        "ok": false,
        "code": "LIFT_FAILED",
        "primitives": [
          "start_camera",
          "capture_rgbd",
          "check_target_identity",
          "plan_pick",
          "execute_grasp"
        ],
        "action": 1
      },
      {
        "step": 3,
        "tool": "execute_skill",
        "skill": "SurveyScene",
        "ok": true,
        "code": "OK",
        "primitives": [
          "start_camera",
          "capture_rgbd",
          "segment_objects",
          "estimate_pose",
          "analyze_occlusion"
        ],
        "action": null
      },
      {
        "step": 4,
        "tool": "execute_skill",
        "skill": "RetryTarget",
        "ok": false,
        "code": "LIFT_FAILED",
        "primitives": [
          "start_camera",
          "capture_rgbd",
          "check_target_identity",
          "plan_pick",
          "execute_grasp"
        ],
        "action": 2
      },
      {
        "step": 5,
        "tool": "execute_skill",
        "skill": "SurveyScene",
        "ok": true,
        "code": "OK",
        "primitives": [
          "start_camera",
          "capture_rgbd",
          "segment_objects",
          "estimate_pose",
          "analyze_occlusion"
        ],
        "action": null
      },
      {
        "step": 6,
        "tool": "execute_skill",
        "skill": "SurveyScene",
        "ok": true,
        "code": "OK",
        "primitives": [
          "start_camera",
          "capture_rgbd",
          "segment_objects",
          "estimate_pose",
          "analyze_occlusion"
        ],
        "action": null
      },
      {
        "step": 7,
        "tool": "execute_skill",
        "skill": "SurveyScene",
        "ok": true,
        "code": "OK",
        "primitives": [
          "start_camera",
          "capture_rgbd",
          "segment_objects",
          "estimate_pose",
          "analyze_occlusion"
        ],
        "action": null
      }
    ],
    "lastFailure": "LIFT_FAILED",
    "recordedActions": 2,
    "seconds": 17.288,
    "available": true,
    "media": "motion",
    "model": "deepseek-flash",
    "usage": {
      "responses": 8,
      "measured": 8,
      "retries": 0,
      "rejected": 0,
      "input_tokens": 14448,
      "cache_hit_tokens": 10112,
      "cache_miss_tokens": 4336,
      "output_tokens": 310,
      "unmeasured_input_tokens": 0,
      "models": [
        "deepseek-flash"
      ],
      "hit_rate": 0.699889,
      "total_tokens": 14758
    },
    "auditOk": true,
    "parsed": true,
    "success": false,
    "loop": {
      "first_step": 6,
      "repeat_step": 7,
      "period": 1,
      "tool": "execute_skill",
      "fingerprint": "047321e2f92a4ff6725aa5f53dcc1ec28fe3c8e9c53c1ae94a65a2391c072d65"
    },
    "status": "DECISION_LOOP",
    "stopType": "decision_loop",
    "stopLabel": "决策循环",
    "reason": "第 7 步在相同状态下重复了第 6 步的 execute_skill 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务"
  },
  "24-8": {
    "n": 24,
    "level": 8,
    "required": 3,
    "steps": 7,
    "tools": 35,
    "delivered": 1,
    "actions": [
      {
        "name": "抓取并放入目标框",
        "object": "蓝色 16 号",
        "result": "未能提起零件",
        "step": 2,
        "track": "T04",
        "code": "LIFT_FAILED",
        "frames": 280,
        "seconds": 9.2833
      },
      {
        "name": "抓取并放入目标框",
        "object": "蓝色 16 号",
        "result": "已交付",
        "step": 4,
        "track": "T04",
        "code": "MOVED",
        "frames": 280,
        "seconds": 9.2833
      }
    ],
    "timeline": [
      {
        "step": 1,
        "tool": "execute_skill",
        "skill": "SurveyScene",
        "ok": true,
        "code": "OK",
        "primitives": [
          "start_camera",
          "capture_rgbd",
          "segment_objects",
          "estimate_pose",
          "analyze_occlusion"
        ],
        "action": null
      },
      {
        "step": 2,
        "tool": "execute_skill",
        "skill": "PickOrExpose",
        "ok": false,
        "code": "LIFT_FAILED",
        "primitives": [
          "start_camera",
          "capture_rgbd",
          "check_target_identity",
          "plan_pick",
          "execute_grasp"
        ],
        "action": 1
      },
      {
        "step": 3,
        "tool": "execute_skill",
        "skill": "SurveyScene",
        "ok": true,
        "code": "OK",
        "primitives": [
          "start_camera",
          "capture_rgbd",
          "segment_objects",
          "estimate_pose",
          "analyze_occlusion"
        ],
        "action": null
      },
      {
        "step": 4,
        "tool": "execute_skill",
        "skill": "RetryTarget",
        "ok": true,
        "code": "MOVED",
        "primitives": [
          "start_camera",
          "capture_rgbd",
          "check_target_identity",
          "plan_pick",
          "execute_grasp"
        ],
        "action": 2
      },
      {
        "step": 5,
        "tool": "execute_skill",
        "skill": "SurveyScene",
        "ok": true,
        "code": "OK",
        "primitives": [
          "start_camera",
          "capture_rgbd",
          "segment_objects",
          "estimate_pose",
          "analyze_occlusion"
        ],
        "action": null
      },
      {
        "step": 6,
        "tool": "execute_skill",
        "skill": "SurveyScene",
        "ok": true,
        "code": "OK",
        "primitives": [
          "start_camera",
          "capture_rgbd",
          "segment_objects",
          "estimate_pose",
          "analyze_occlusion"
        ],
        "action": null
      },
      {
        "step": 7,
        "tool": "execute_skill",
        "skill": "SurveyScene",
        "ok": true,
        "code": "OK",
        "primitives": [
          "start_camera",
          "capture_rgbd",
          "segment_objects",
          "estimate_pose",
          "analyze_occlusion"
        ],
        "action": null
      }
    ],
    "lastFailure": "LIFT_FAILED",
    "recordedActions": 2,
    "seconds": 17.831,
    "available": true,
    "media": "motion",
    "model": "deepseek-flash",
    "usage": {
      "responses": 8,
      "measured": 8,
      "retries": 0,
      "rejected": 0,
      "input_tokens": 14565,
      "cache_hit_tokens": 11904,
      "cache_miss_tokens": 2661,
      "output_tokens": 382,
      "unmeasured_input_tokens": 0,
      "models": [
        "deepseek-flash"
      ],
      "hit_rate": 0.817302,
      "total_tokens": 14947
    },
    "auditOk": true,
    "parsed": true,
    "success": false,
    "loop": {
      "first_step": 6,
      "repeat_step": 7,
      "period": 1,
      "tool": "execute_skill",
      "fingerprint": "9fd719b22fd8a370057023372b1434721f62c4cd66dab9f16b98ec66708af74f"
    },
    "status": "DECISION_LOOP",
    "stopType": "decision_loop",
    "stopLabel": "决策循环",
    "reason": "第 7 步在相同状态下重复了第 6 步的 execute_skill 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务"
  },
  "32-3": {
    "n": 32,
    "level": 3,
    "required": 1,
    "steps": 2,
    "tools": 10,
    "delivered": 1,
    "actions": [
      {
        "name": "抓取并放入目标框",
        "object": "白色 15 号",
        "result": "已交付",
        "step": 2,
        "track": "T05",
        "code": "MOVED",
        "frames": 280,
        "seconds": 9.2833
      }
    ],
    "timeline": [
      {
        "step": 1,
        "tool": "execute_skill",
        "skill": "SurveyScene",
        "ok": true,
        "code": "OK",
        "primitives": [
          "start_camera",
          "capture_rgbd",
          "segment_objects",
          "estimate_pose",
          "analyze_occlusion"
        ],
        "action": null
      },
      {
        "step": 2,
        "tool": "execute_skill",
        "skill": "PickOrExpose",
        "ok": true,
        "code": "MOVED",
        "primitives": [
          "start_camera",
          "capture_rgbd",
          "check_target_identity",
          "plan_pick",
          "execute_grasp"
        ],
        "action": 1
      }
    ],
    "lastFailure": null,
    "recordedActions": 1,
    "seconds": 5.578,
    "available": true,
    "media": "motion",
    "model": "deepseek-flash",
    "usage": {
      "responses": 3,
      "measured": 3,
      "retries": 0,
      "rejected": 0,
      "input_tokens": 4353,
      "cache_hit_tokens": 3328,
      "cache_miss_tokens": 1025,
      "output_tokens": 141,
      "unmeasured_input_tokens": 0,
      "models": [
        "deepseek-flash"
      ],
      "hit_rate": 0.76453,
      "total_tokens": 4494
    },
    "auditOk": true,
    "parsed": true,
    "success": true,
    "loop": null,
    "status": "SUCCESS",
    "stopType": "success",
    "stopLabel": "已完成",
    "reason": "已按指令完成交付"
  },
  "80-3": {
    "n": 80,
    "level": 3,
    "required": 1,
    "steps": 4,
    "tools": 21,
    "delivered": 0,
    "actions": [],
    "timeline": [
      {
        "step": 1,
        "tool": "execute_skill",
        "skill": "SurveyScene",
        "ok": true,
        "code": "OK",
        "primitives": [
          "start_camera",
          "capture_rgbd",
          "segment_objects",
          "estimate_pose",
          "analyze_occlusion"
        ],
        "action": null
      },
      {
        "step": 2,
        "tool": "execute_skill",
        "skill": "PickOrExpose",
        "ok": false,
        "code": "GRIPPER_BLOCKED",
        "primitives": [
          "start_camera",
          "capture_rgbd",
          "check_target_identity",
          "plan_pick",
          "plan_push",
          "plan_pick"
        ],
        "action": null
      },
      {
        "step": 3,
        "tool": "execute_skill",
        "skill": "SurveyScene",
        "ok": true,
        "code": "OK",
        "primitives": [
          "start_camera",
          "capture_rgbd",
          "segment_objects",
          "estimate_pose",
          "analyze_occlusion"
        ],
        "action": null
      },
      {
        "step": 4,
        "tool": "execute_skill",
        "skill": "SurveyScene",
        "ok": true,
        "code": "OK",
        "primitives": [
          "start_camera",
          "capture_rgbd",
          "segment_objects",
          "estimate_pose",
          "analyze_occlusion"
        ],
        "action": null
      }
    ],
    "lastFailure": "GRIPPER_BLOCKED",
    "recordedActions": 0,
    "seconds": 7.686,
    "available": true,
    "media": "orbit",
    "model": "deepseek-flash",
    "usage": {
      "responses": 5,
      "measured": 5,
      "retries": 0,
      "rejected": 0,
      "input_tokens": 8816,
      "cache_hit_tokens": 7168,
      "cache_miss_tokens": 1648,
      "output_tokens": 209,
      "unmeasured_input_tokens": 0,
      "models": [
        "deepseek-flash"
      ],
      "hit_rate": 0.813067,
      "total_tokens": 9025
    },
    "auditOk": true,
    "parsed": true,
    "success": false,
    "loop": {
      "first_step": 3,
      "repeat_step": 4,
      "period": 1,
      "tool": "execute_skill",
      "fingerprint": "5a3765dc8544e9455950140d39c37ec852e217aba1526c786ddd65eab36bc6e6"
    },
    "status": "DECISION_LOOP",
    "stopType": "decision_loop",
    "stopLabel": "决策循环",
    "reason": "第 4 步在相同状态下重复了第 3 步的 execute_skill 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务"
  }
};

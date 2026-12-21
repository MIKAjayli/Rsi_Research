window.FROZEN = {
  "cases": {
    "24-1": {
      "n": 24,
      "level": 1,
      "required": 1,
      "steps": 3,
      "tools": 8,
      "delivered": 1,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "黄色 19 号",
          "result": "已交付",
          "step": 3,
          "track": "T03",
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
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 3,
          "tool": "execute_skill",
          "skill": "GraspAndVerify",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1
        }
      ],
      "lastFailure": null,
      "recordedActions": 1,
      "seconds": 9.453,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 4,
        "measured": 4,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 6278,
        "cache_hit_tokens": 4608,
        "cache_miss_tokens": 1670,
        "output_tokens": 159,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.733992,
        "total_tokens": 6437
      },
      "auditOk": true,
      "parsed": true,
      "success": true,
      "loop": null,
      "status": "SUCCESS",
      "stopType": "success",
      "stopLabel": "已完成",
      "reason": "已按指令完成交付",
      "source": "recordings",
      "parallel": 2,
      "firstSuccess": true,
      "wrong": 0,
      "recoveries": 0,
      "planFailures": 0,
      "moves": 0,
      "scored": true
    },
    "24-2": {
      "n": 24,
      "level": 2,
      "required": 1,
      "steps": 4,
      "tools": 8,
      "delivered": 1,
      "actions": [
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
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 3,
          "tool": "plan_pick",
          "skill": null,
          "ok": true,
          "code": "PLANNED",
          "primitives": [],
          "action": null
        },
        {
          "step": 4,
          "tool": "execute_grasp",
          "skill": null,
          "ok": true,
          "code": "MOVED",
          "primitives": [],
          "action": 1
        }
      ],
      "lastFailure": null,
      "recordedActions": 1,
      "seconds": 12.667,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 5,
        "measured": 5,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 8205,
        "cache_hit_tokens": 6784,
        "cache_miss_tokens": 1421,
        "output_tokens": 210,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.826813,
        "total_tokens": 8415
      },
      "auditOk": true,
      "parsed": true,
      "success": true,
      "loop": null,
      "status": "SUCCESS",
      "stopType": "success",
      "stopLabel": "已完成",
      "reason": "已按指令完成交付",
      "source": "full",
      "parallel": 4,
      "firstSuccess": true,
      "wrong": 0,
      "recoveries": 0,
      "planFailures": 0,
      "moves": 0,
      "scored": true
    },
    "24-3": {
      "n": 24,
      "level": 3,
      "required": 1,
      "steps": 3,
      "tools": 15,
      "delivered": 1,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "白色 15 号",
          "result": "未能提起零件",
          "step": 2,
          "track": "T05",
          "code": "LIFT_FAILED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "抓取并放入目标框",
          "object": "白色 15 号",
          "result": "已交付",
          "step": 3,
          "track": "T05",
          "code": "MOVED",
          "frames": 315,
          "seconds": 10.4583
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
        }
      ],
      "lastFailure": "LIFT_FAILED",
      "recordedActions": 2,
      "seconds": 22.553,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 4,
        "measured": 4,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 6552,
        "cache_hit_tokens": 4992,
        "cache_miss_tokens": 1560,
        "output_tokens": 176,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.761905,
        "total_tokens": 6728
      },
      "auditOk": true,
      "parsed": true,
      "success": true,
      "loop": null,
      "status": "SUCCESS",
      "stopType": "success",
      "stopLabel": "已完成",
      "reason": "已按指令完成交付",
      "source": "full",
      "parallel": 4,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 1,
      "planFailures": 0,
      "moves": 0,
      "scored": true
    },
    "24-4": {
      "n": 24,
      "level": 4,
      "required": 1,
      "steps": 2,
      "tools": 10,
      "delivered": 1,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "银色 14 号",
          "result": "已交付",
          "step": 2,
          "track": "T16",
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
      "seconds": 9.448,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 3,
        "measured": 3,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 4315,
        "cache_hit_tokens": 3328,
        "cache_miss_tokens": 987,
        "output_tokens": 141,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.771263,
        "total_tokens": 4456
      },
      "auditOk": true,
      "parsed": true,
      "success": true,
      "loop": null,
      "status": "SUCCESS",
      "stopType": "success",
      "stopLabel": "已完成",
      "reason": "已按指令完成交付",
      "source": "recordings",
      "parallel": 2,
      "firstSuccess": true,
      "wrong": 0,
      "recoveries": 0,
      "planFailures": 0,
      "moves": 0,
      "scored": true
    },
    "24-5": {
      "n": 24,
      "level": 5,
      "required": 2,
      "steps": 6,
      "tools": 15,
      "delivered": 1,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "黄色 19 号",
          "result": "已交付",
          "step": 3,
          "track": "T03",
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
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 3,
          "tool": "execute_skill",
          "skill": "GraspAndVerify",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1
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
        },
        {
          "step": 5,
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 6,
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": null,
      "recordedActions": 1,
      "seconds": 14.094,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 7,
        "measured": 7,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 13073,
        "cache_hit_tokens": 10112,
        "cache_miss_tokens": 2961,
        "output_tokens": 265,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.773503,
        "total_tokens": 13338
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 5,
        "repeat_step": 6,
        "period": 1,
        "tool": "check_graspable",
        "fingerprint": "97c18b0834a8fe4719b834916064bb8c1658151c48478e5960f0cd80ab2b932f"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 6 步在相同状态下重复了第 5 步的 check_graspable 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 4,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 0,
      "planFailures": 0,
      "moves": 0,
      "scored": true
    },
    "24-6": {
      "n": 24,
      "level": 6,
      "required": 1,
      "steps": 11,
      "tools": 45,
      "delivered": 0,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "白色 15 号",
          "result": "已暂存",
          "step": 2,
          "track": "T07",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "橙色 4 号",
          "result": "已暂存",
          "step": 4,
          "track": "T12",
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
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T11",
            "blocker": "T07",
            "unlocked": 0
          }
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
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 2,
          "corridor": {
            "target": "T11",
            "blocker": "T08",
            "unlocked": 3
          }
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
          "tool": "check_graspable",
          "skill": null,
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [],
          "action": null,
          "corridor": {
            "target": "T11",
            "blocker": "T08",
            "unlocked": 12
          }
        },
        {
          "step": 7,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 8,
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
          "step": 9,
          "tool": "check_graspable",
          "skill": null,
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [],
          "action": null,
          "corridor": {
            "target": "T11",
            "blocker": "T08",
            "unlocked": 12
          }
        },
        {
          "step": 10,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": false,
          "code": "UNBOUND_TARGET",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T11",
            "blocker": "T08",
            "unlocked": 12
          }
        },
        {
          "step": 11,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": false,
          "code": "UNBOUND_TARGET",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T11",
            "blocker": "T08",
            "unlocked": 12
          }
        }
      ],
      "lastFailure": "UNBOUND_TARGET",
      "recordedActions": 2,
      "seconds": 44.447,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 12,
        "measured": 12,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 24414,
        "cache_hit_tokens": 18688,
        "cache_miss_tokens": 5726,
        "output_tokens": 422,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.765462,
        "total_tokens": 24836
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 10,
        "repeat_step": 11,
        "period": 1,
        "tool": "execute_skill",
        "fingerprint": "57b84924b3e5d67e42044e2928ad1842f94be8b163db2de756415d993dcf3e74"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 11 步在相同状态下重复了第 10 步的 execute_skill 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "recordings",
      "parallel": 2,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 5,
      "planFailures": 8,
      "moves": 2,
      "scored": true
    },
    "24-7": {
      "n": 24,
      "level": 7,
      "required": 2,
      "steps": 8,
      "tools": 27,
      "delivered": 1,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "黄色 19 号",
          "result": "已交付",
          "step": 3,
          "track": "T03",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "橙色 4 号",
          "result": "CONTACT_REJECTED",
          "step": 5,
          "track": "T12",
          "code": "CONTACT_REJECTED",
          "frames": 315,
          "seconds": 10.4583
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
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 3,
          "tool": "execute_skill",
          "skill": "GraspAndVerify",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1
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
        },
        {
          "step": 5,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": false,
          "code": "CONTACT_REJECTED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 2,
          "corridor": {
            "target": "T11",
            "blocker": "T07",
            "unlocked": 0
          }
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
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 8,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "CONTACT_REJECTED",
      "recordedActions": 2,
      "seconds": 24.072,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 9,
        "measured": 9,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 17624,
        "cache_hit_tokens": 13184,
        "cache_miss_tokens": 4440,
        "output_tokens": 333,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.748071,
        "total_tokens": 17957
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 7,
        "repeat_step": 8,
        "period": 1,
        "tool": "query_inventory",
        "fingerprint": "158e004047c88c30eac69e38f51b5db98d2ad20c872a248de4f61a1fd1446e69"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 8 步在相同状态下重复了第 7 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 4,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 3,
      "planFailures": 2,
      "moves": 1,
      "scored": true
    },
    "24-8": {
      "n": 24,
      "level": 8,
      "required": 3,
      "steps": 18,
      "tools": 55,
      "delivered": 2,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "蓝色 16 号",
          "result": "已交付",
          "step": 3,
          "track": "T04",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "抓取并放入目标框",
          "object": "银色 14 号",
          "result": "已交付",
          "step": 5,
          "track": "T16",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "橙色 4 号",
          "result": "未能提起零件",
          "step": 7,
          "track": "T12",
          "code": "LIFT_FAILED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "白色 15 号",
          "result": "已暂存",
          "step": 12,
          "track": "T07",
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
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 3,
          "tool": "execute_skill",
          "skill": "GraspAndVerify",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1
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
        },
        {
          "step": 5,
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
          "action": 2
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
          "skill": "PickOrExpose",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 3,
          "corridor": {
            "target": "T11",
            "blocker": "T12",
            "unlocked": 0
          }
        },
        {
          "step": 8,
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
          "step": 9,
          "tool": "execute_skill",
          "skill": "RetryTarget",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T11",
            "blocker": "T07",
            "unlocked": 0
          }
        },
        {
          "step": 10,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 11,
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
          "step": 12,
          "tool": "execute_skill",
          "skill": "PushOrRemove",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 4
        },
        {
          "step": 13,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 14,
          "tool": "check_graspable",
          "skill": null,
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [],
          "action": null,
          "corridor": {
            "target": "T11",
            "blocker": "T20",
            "unlocked": 0
          }
        },
        {
          "step": 15,
          "tool": "execute_skill",
          "skill": "PushOrRemove",
          "ok": false,
          "code": "UNBOUND_TARGET",
          "primitives": [
            "check_target_identity"
          ],
          "action": null
        },
        {
          "step": 16,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 17,
          "tool": "check_graspable",
          "skill": null,
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [],
          "action": null,
          "corridor": {
            "target": "T11",
            "blocker": "T20",
            "unlocked": 0
          }
        },
        {
          "step": 18,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "GRIPPER_BLOCKED",
      "recordedActions": 4,
      "seconds": 62.785,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 19,
        "measured": 19,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 41362,
        "cache_hit_tokens": 30592,
        "cache_miss_tokens": 10770,
        "output_tokens": 669,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.739616,
        "total_tokens": 42031
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 16,
        "repeat_step": 18,
        "period": 2,
        "tool": "query_inventory",
        "fingerprint": "199205d4a51edb19758b578b6a004c7a9ba22cb3f0f1414160dde5b6752a1b56"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 18 步在相同状态下重复了第 16 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 2 步的循环并终止本次任务",
      "source": "recordings",
      "parallel": 2,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 5,
      "planFailures": 6,
      "moves": 2,
      "scored": true
    },
    "32-1": {
      "n": 32,
      "level": 1,
      "required": 1,
      "steps": 3,
      "tools": 8,
      "delivered": 1,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "橙色 19 号",
          "result": "已交付",
          "step": 3,
          "track": "T11",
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
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 3,
          "tool": "execute_skill",
          "skill": "GraspAndVerify",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1
        }
      ],
      "lastFailure": null,
      "recordedActions": 1,
      "seconds": 18.671,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 4,
        "measured": 4,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 6328,
        "cache_hit_tokens": 4992,
        "cache_miss_tokens": 1336,
        "output_tokens": 159,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.788875,
        "total_tokens": 6487
      },
      "auditOk": true,
      "parsed": true,
      "success": true,
      "loop": null,
      "status": "SUCCESS",
      "stopType": "success",
      "stopLabel": "已完成",
      "reason": "已按指令完成交付",
      "source": "full",
      "parallel": 8,
      "firstSuccess": true,
      "wrong": 0,
      "recoveries": 0,
      "planFailures": 0,
      "moves": 0,
      "scored": true
    },
    "32-2": {
      "n": 32,
      "level": 2,
      "required": 1,
      "steps": 2,
      "tools": 10,
      "delivered": 1,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "蓝色 16 号",
          "result": "已交付",
          "step": 2,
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
      "seconds": 18.605,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 3,
        "measured": 3,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 4302,
        "cache_hit_tokens": 3456,
        "cache_miss_tokens": 846,
        "output_tokens": 140,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.803347,
        "total_tokens": 4442
      },
      "auditOk": true,
      "parsed": true,
      "success": true,
      "loop": null,
      "status": "SUCCESS",
      "stopType": "success",
      "stopLabel": "已完成",
      "reason": "已按指令完成交付",
      "source": "full",
      "parallel": 8,
      "firstSuccess": true,
      "wrong": 0,
      "recoveries": 0,
      "planFailures": 0,
      "moves": 0,
      "scored": true
    },
    "32-3": {
      "n": 32,
      "level": 3,
      "required": 1,
      "steps": 3,
      "tools": 15,
      "delivered": 1,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "白色 15 号",
          "result": "未能提起零件",
          "step": 2,
          "track": "T05",
          "code": "LIFT_FAILED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "抓取并放入目标框",
          "object": "白色 15 号",
          "result": "已交付",
          "step": 3,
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
        }
      ],
      "lastFailure": "LIFT_FAILED",
      "recordedActions": 2,
      "seconds": 29.887,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 4,
        "measured": 4,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 6559,
        "cache_hit_tokens": 5120,
        "cache_miss_tokens": 1439,
        "output_tokens": 176,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.780607,
        "total_tokens": 6735
      },
      "auditOk": true,
      "parsed": true,
      "success": true,
      "loop": null,
      "status": "SUCCESS",
      "stopType": "success",
      "stopLabel": "已完成",
      "reason": "已按指令完成交付",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 1,
      "planFailures": 0,
      "moves": 0,
      "scored": true
    },
    "32-4": {
      "n": 32,
      "level": 4,
      "required": 1,
      "steps": 4,
      "tools": 20,
      "delivered": 1,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "银色 14 号",
          "result": "零件尚未稳定",
          "step": 2,
          "track": "T22",
          "code": "UNSETTLED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "抓取并放入目标框",
          "object": "银色 14 号",
          "result": "已交付",
          "step": 4,
          "track": "T22",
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
          "code": "UNSETTLED",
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
        }
      ],
      "lastFailure": "UNSETTLED",
      "recordedActions": 2,
      "seconds": 29.901,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 5,
        "measured": 5,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 8878,
        "cache_hit_tokens": 6528,
        "cache_miss_tokens": 2350,
        "output_tokens": 210,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.735301,
        "total_tokens": 9088
      },
      "auditOk": true,
      "parsed": true,
      "success": true,
      "loop": null,
      "status": "SUCCESS",
      "stopType": "success",
      "stopLabel": "已完成",
      "reason": "已按指令完成交付",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 1,
      "planFailures": 0,
      "moves": 0,
      "scored": true
    },
    "32-5": {
      "n": 32,
      "level": 5,
      "required": 2,
      "steps": 6,
      "tools": 15,
      "delivered": 1,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "橙色 19 号",
          "result": "已交付",
          "step": 3,
          "track": "T11",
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
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 3,
          "tool": "execute_skill",
          "skill": "GraspAndVerify",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1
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
        },
        {
          "step": 5,
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 6,
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": null,
      "recordedActions": 1,
      "seconds": 20.984,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 7,
        "measured": 7,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 13176,
        "cache_hit_tokens": 10112,
        "cache_miss_tokens": 3064,
        "output_tokens": 265,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.767456,
        "total_tokens": 13441
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 5,
        "repeat_step": 6,
        "period": 1,
        "tool": "check_graspable",
        "fingerprint": "1accc30c54c02f429cac8ccf2f7d5bfaefe2f6c15b548fd01986b19d79b60183"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 6 步在相同状态下重复了第 5 步的 check_graspable 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 0,
      "planFailures": 0,
      "moves": 0,
      "scored": true
    },
    "32-6": {
      "n": 32,
      "level": 6,
      "required": 1,
      "steps": 8,
      "tools": 25,
      "delivered": 0,
      "actions": [
        {
          "name": "框内拨动",
          "object": "橙色 19 号",
          "result": "已拨动",
          "step": 2,
          "track": "T11",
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
            "plan_push",
            "execute_push"
          ],
          "action": 1,
          "corridor": {
            "target": "T13",
            "blocker": "T11",
            "unlocked": 0
          }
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
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 5,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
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
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 8,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "GRIPPER_BLOCKED",
      "recordedActions": 1,
      "seconds": 21.681,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 9,
        "measured": 9,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 16373,
        "cache_hit_tokens": 13184,
        "cache_miss_tokens": 3189,
        "output_tokens": 293,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.805228,
        "total_tokens": 16666
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 7,
        "repeat_step": 8,
        "period": 1,
        "tool": "query_inventory",
        "fingerprint": "8fd64feaf75db0341e216cb225aab61e18a5cc1a1c0315d5cd0e38ace85f6d78"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 8 步在相同状态下重复了第 7 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 1,
      "planFailures": 1,
      "moves": 1,
      "scored": true
    },
    "32-7": {
      "n": 32,
      "level": 7,
      "required": 2,
      "steps": 5,
      "tools": 17,
      "delivered": 1,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "黄色 19 号",
          "result": "已交付",
          "step": 2,
          "track": "T02",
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
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 5,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": null,
      "recordedActions": 1,
      "seconds": 19.998,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 6,
        "measured": 6,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 11314,
        "cache_hit_tokens": 8320,
        "cache_miss_tokens": 2994,
        "output_tokens": 243,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.735372,
        "total_tokens": 11557
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 4,
        "repeat_step": 5,
        "period": 1,
        "tool": "query_inventory",
        "fingerprint": "5a240e2391aa2c4460a1f430797bee97d84803a89e1afd93fb452e677f575fd5"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 5 步在相同状态下重复了第 4 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 0,
      "planFailures": 0,
      "moves": 0,
      "scored": true
    },
    "32-8": {
      "n": 32,
      "level": 8,
      "required": 3,
      "steps": 9,
      "tools": 36,
      "delivered": 1,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "蓝色 16 号",
          "result": "已交付",
          "step": 2,
          "track": "T04",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "框内拨动",
          "object": "白色 826 号",
          "result": "已拨动",
          "step": 4,
          "track": "T27",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "框内拨动",
          "object": "绿色 15 号",
          "result": "已拨动",
          "step": 6,
          "track": "T21",
          "code": "MOVED",
          "frames": 155,
          "seconds": 5.1083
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
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "execute_push"
          ],
          "action": 2,
          "corridor": {
            "target": "T22",
            "blocker": "T27",
            "unlocked": 0
          }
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
          "skill": "PushOrRemove",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "execute_push"
          ],
          "action": 3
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
        },
        {
          "step": 8,
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 9,
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "GRIPPER_BLOCKED",
      "recordedActions": 3,
      "seconds": 36.162,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 10,
        "measured": 10,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 19356,
        "cache_hit_tokens": 14848,
        "cache_miss_tokens": 4508,
        "output_tokens": 422,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.767101,
        "total_tokens": 19778
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 8,
        "repeat_step": 9,
        "period": 1,
        "tool": "check_graspable",
        "fingerprint": "982d1af062969aa40fc86159e2cdd3cf685c3616ef9b23feb27637b51746b323"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 9 步在相同状态下重复了第 8 步的 check_graspable 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 1,
      "planFailures": 1,
      "moves": 2,
      "scored": true
    },
    "40-1": {
      "n": 40,
      "level": 1,
      "required": 1,
      "steps": 3,
      "tools": 7,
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
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 3,
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": null,
      "recordedActions": 0,
      "seconds": 6.444,
      "available": true,
      "media": "orbit",
      "model": "deepseek-flash",
      "usage": {
        "responses": 4,
        "measured": 4,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 6372,
        "cache_hit_tokens": 5120,
        "cache_miss_tokens": 1252,
        "output_tokens": 141,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.803515,
        "total_tokens": 6513
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 2,
        "repeat_step": 3,
        "period": 1,
        "tool": "check_graspable",
        "fingerprint": "eb987ca32c0348fea980b15672fea4f911620ac7dbd93f42b610125119f665d0"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 3 步在相同状态下重复了第 2 步的 check_graspable 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 0,
      "planFailures": 0,
      "moves": 0,
      "scored": true
    },
    "40-2": {
      "n": 40,
      "level": 2,
      "required": 1,
      "steps": 5,
      "tools": 19,
      "delivered": 0,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "绿色 14 号",
          "result": "已暂存",
          "step": 2,
          "track": "T07",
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
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T04",
            "blocker": "T07",
            "unlocked": 6
          }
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
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 5,
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "NO_FREE_SPACE",
      "recordedActions": 1,
      "seconds": 22.246,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 6,
        "measured": 6,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 11296,
        "cache_hit_tokens": 8576,
        "cache_miss_tokens": 2720,
        "output_tokens": 212,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.759207,
        "total_tokens": 11508
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 4,
        "repeat_step": 5,
        "period": 1,
        "tool": "check_graspable",
        "fingerprint": "7e4404adbeec537ed9ac0af2fd72901c85eafe7dc6b7891f76ae7283e6aa250e"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 5 步在相同状态下重复了第 4 步的 check_graspable 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 2,
      "planFailures": 2,
      "moves": 1,
      "scored": true
    },
    "40-3": {
      "n": 40,
      "level": 3,
      "required": 1,
      "steps": 17,
      "tools": 74,
      "delivered": 1,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "绿色 14 号",
          "result": "已暂存",
          "step": 2,
          "track": "T07",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "黑色 3 号",
          "result": "CONTACT_REJECTED",
          "step": 4,
          "track": "T14",
          "code": "CONTACT_REJECTED",
          "frames": 301,
          "seconds": 9.9917
        },
        {
          "name": "移至暂存区",
          "object": "黄色 15 号",
          "result": "未能提起零件",
          "step": 12,
          "track": "T19",
          "code": "LIFT_FAILED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "银色 16 号",
          "result": "已暂存",
          "step": 15,
          "track": "T11",
          "code": "MOVED",
          "frames": 301,
          "seconds": 9.9917
        },
        {
          "name": "抓取并放入目标框",
          "object": "白色 15 号",
          "result": "已交付",
          "step": 17,
          "track": "T05",
          "code": "MOVED",
          "frames": 301,
          "seconds": 9.9917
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
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T05",
            "blocker": "T07",
            "unlocked": 0
          }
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
          "skill": "PickOrExpose",
          "ok": false,
          "code": "CONTACT_REJECTED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 2,
          "corridor": {
            "target": "T05",
            "blocker": "T11",
            "unlocked": 0
          }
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
          "skill": "TryNextBlocker",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick"
          ],
          "action": null
        },
        {
          "step": 7,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 8,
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
          "step": 9,
          "tool": "execute_skill",
          "skill": "TryNextBlocker",
          "ok": false,
          "code": "UNBOUND_TARGET",
          "primitives": [
            "check_target_identity"
          ],
          "action": null
        },
        {
          "step": 10,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 11,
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
          "step": 12,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 3,
          "corridor": {
            "target": "T05",
            "blocker": "T11",
            "unlocked": 7
          }
        },
        {
          "step": 13,
          "tool": "execute_skill",
          "skill": "RetryTarget",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T05",
            "blocker": "T11",
            "unlocked": 11
          }
        },
        {
          "step": 14,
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
          "step": 15,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 4,
          "corridor": {
            "target": "T05",
            "blocker": "T11",
            "unlocked": 11
          }
        },
        {
          "step": 16,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 17,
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
          "action": 5
        }
      ],
      "lastFailure": "NO_FREE_SPACE",
      "recordedActions": 5,
      "seconds": 83.582,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 18,
        "measured": 18,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 39055,
        "cache_hit_tokens": 28288,
        "cache_miss_tokens": 10767,
        "output_tokens": 649,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.724312,
        "total_tokens": 39704
      },
      "auditOk": true,
      "parsed": true,
      "success": true,
      "loop": null,
      "status": "SUCCESS",
      "stopType": "success",
      "stopLabel": "已完成",
      "reason": "已按指令完成交付",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 13,
      "planFailures": 11,
      "moves": 4,
      "scored": true
    },
    "40-4": {
      "n": 40,
      "level": 4,
      "required": 1,
      "steps": 8,
      "tools": 43,
      "delivered": 0,
      "actions": [
        {
          "name": "框内拨动",
          "object": "白色 826 号",
          "result": "已拨动",
          "step": 2,
          "track": "T33",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "黄色 13 号",
          "result": "未能提起零件",
          "step": 4,
          "track": "T22",
          "code": "LIFT_FAILED",
          "frames": 301,
          "seconds": 9.9917
        },
        {
          "name": "移至暂存区",
          "object": "黄色 13 号",
          "result": "已暂存",
          "step": 6,
          "track": "T22",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "框内拨动",
          "object": "白色 826 号",
          "result": "有零件移出工位",
          "step": 8,
          "track": "T33",
          "code": "OUTSIDE_WORKCELL",
          "frames": 301,
          "seconds": 9.9917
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
            "plan_push",
            "execute_push"
          ],
          "action": 1,
          "corridor": {
            "target": "T28",
            "blocker": "T22",
            "unlocked": 0
          }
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
          "skill": "PickOrExpose",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 2,
          "corridor": {
            "target": "T28",
            "blocker": "T33",
            "unlocked": 1
          }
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
          "skill": "TryNextBlocker",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 3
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
        },
        {
          "step": 8,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": false,
          "code": "OUTSIDE_WORKCELL",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "execute_push"
          ],
          "action": 4,
          "corridor": {
            "target": "T28",
            "blocker": "T33",
            "unlocked": 0
          }
        }
      ],
      "lastFailure": "OUTSIDE_WORKCELL",
      "recordedActions": 4,
      "seconds": 68.233,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 9,
        "measured": 9,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 17566,
        "cache_hit_tokens": 12672,
        "cache_miss_tokens": 4894,
        "output_tokens": 351,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.721394,
        "total_tokens": 17917
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": null,
      "status": "OUTSIDE_WORKCELL",
      "stopType": "physical_stop",
      "stopLabel": "有零件移出工位",
      "reason": "有零件移出工位",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 6,
      "planFailures": 5,
      "moves": 4,
      "scored": true
    },
    "40-5": {
      "n": 40,
      "level": 5,
      "required": 2,
      "steps": 6,
      "tools": 15,
      "delivered": 1,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "橙色 19 号",
          "result": "已交付",
          "step": 3,
          "track": "T12",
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
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 3,
          "tool": "execute_skill",
          "skill": "GraspAndVerify",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1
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
        },
        {
          "step": 5,
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 6,
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": null,
      "recordedActions": 1,
      "seconds": 20.929,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 7,
        "measured": 7,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 13254,
        "cache_hit_tokens": 10240,
        "cache_miss_tokens": 3014,
        "output_tokens": 265,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.772597,
        "total_tokens": 13519
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 5,
        "repeat_step": 6,
        "period": 1,
        "tool": "check_graspable",
        "fingerprint": "b5f6d666ec56d4fdf47fe4cce9000136ea91ce715864baa79b7b715b92f60168"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 6 步在相同状态下重复了第 5 步的 check_graspable 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 0,
      "planFailures": 0,
      "moves": 0,
      "scored": true
    },
    "40-6": {
      "n": 40,
      "level": 6,
      "required": 1,
      "steps": 17,
      "tools": 73,
      "delivered": 0,
      "actions": [
        {
          "name": "框内拨动",
          "object": "橙色 19 号",
          "result": "已拨动",
          "step": 2,
          "track": "T12",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "黄色 15 号",
          "result": "未能提起零件",
          "step": 4,
          "track": "T19",
          "code": "LIFT_FAILED",
          "frames": 301,
          "seconds": 9.9917
        },
        {
          "name": "移至暂存区",
          "object": "黄色 15 号",
          "result": "已暂存",
          "step": 6,
          "track": "T19",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "框内拨动",
          "object": "橙色 19 号",
          "result": "拨动未达到位移要求",
          "step": 8,
          "track": "T12",
          "code": "NO_EFFECT",
          "frames": 301,
          "seconds": 9.9917
        },
        {
          "name": "移至暂存区",
          "object": "白色 15 号",
          "result": "CONTACT_REJECTED",
          "step": 12,
          "track": "T09",
          "code": "CONTACT_REJECTED",
          "frames": 301,
          "seconds": 9.9917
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
            "plan_push",
            "execute_push"
          ],
          "action": 1,
          "corridor": {
            "target": "T15",
            "blocker": "T12",
            "unlocked": 0
          }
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
          "skill": "PickOrExpose",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 2,
          "corridor": {
            "target": "T15",
            "blocker": "T12",
            "unlocked": 0
          }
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
          "skill": "TryNextBlocker",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 3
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
        },
        {
          "step": 8,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": false,
          "code": "NO_EFFECT",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "execute_push"
          ],
          "action": 4,
          "corridor": {
            "target": "T15",
            "blocker": "T12",
            "unlocked": 0
          }
        },
        {
          "step": 9,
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
          "step": 10,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 11,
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
          "step": 12,
          "tool": "execute_skill",
          "skill": "TryNextBlocker",
          "ok": false,
          "code": "CONTACT_REJECTED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 5
        },
        {
          "step": 13,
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
          "step": 14,
          "tool": "execute_skill",
          "skill": "TryNextBlocker",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick"
          ],
          "action": null
        },
        {
          "step": 15,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 16,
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
          "step": 17,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "GRIPPER_BLOCKED",
      "recordedActions": 5,
      "seconds": 86.624,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 18,
        "measured": 18,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 37916,
        "cache_hit_tokens": 28416,
        "cache_miss_tokens": 9500,
        "output_tokens": 626,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.749446,
        "total_tokens": 38542
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 15,
        "repeat_step": 17,
        "period": 2,
        "tool": "query_inventory",
        "fingerprint": "9589b31a7ccb24e7d359ad3a8838eaeeef4260e4d726e30761db41e6f2f2b56e"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 17 步在相同状态下重复了第 15 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 2 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 11,
      "planFailures": 8,
      "moves": 5,
      "scored": true
    },
    "40-7": {
      "n": 40,
      "level": 7,
      "required": 2,
      "steps": 18,
      "tools": 55,
      "delivered": 1,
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
          "result": "已交付",
          "step": 3,
          "track": "T03",
          "code": "MOVED",
          "frames": 301,
          "seconds": 9.9917
        },
        {
          "name": "框内拨动",
          "object": "橙色 19 号",
          "result": "已拨动",
          "step": 5,
          "track": "T12",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "白色 15 号",
          "result": "CONTACT_REJECTED",
          "step": 11,
          "track": "T09",
          "code": "CONTACT_REJECTED",
          "frames": 301,
          "seconds": 9.9917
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
        },
        {
          "step": 5,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "execute_push"
          ],
          "action": 3,
          "corridor": {
            "target": "T15",
            "blocker": "T12",
            "unlocked": 0
          }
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
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 8,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 9,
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
          "step": 10,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 11,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": false,
          "code": "CONTACT_REJECTED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 4,
          "corridor": {
            "target": "T15",
            "blocker": "T12",
            "unlocked": 0
          }
        },
        {
          "step": 12,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 13,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 14,
          "tool": "execute_skill",
          "skill": "TryNextBlocker",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick"
          ],
          "action": null
        },
        {
          "step": 15,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 16,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 17,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 18,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "GRIPPER_BLOCKED",
      "recordedActions": 4,
      "seconds": 72.387,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 19,
        "measured": 19,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 40342,
        "cache_hit_tokens": 30592,
        "cache_miss_tokens": 9750,
        "output_tokens": 611,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.758316,
        "total_tokens": 40953
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 17,
        "repeat_step": 18,
        "period": 1,
        "tool": "query_inventory",
        "fingerprint": "9cb056fd6544bbcbe84f60d2f2025b1d7692dd9768361f9235397f36493fc70b"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 18 步在相同状态下重复了第 17 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 7,
      "planFailures": 5,
      "moves": 2,
      "scored": true
    },
    "40-8": {
      "n": 40,
      "level": 8,
      "required": 3,
      "steps": 5,
      "tools": 19,
      "delivered": 0,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "绿色 14 号",
          "result": "已暂存",
          "step": 2,
          "track": "T07",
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
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T04",
            "blocker": "T07",
            "unlocked": 6
          }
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
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 5,
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "NO_FREE_SPACE",
      "recordedActions": 1,
      "seconds": 21.333,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 6,
        "measured": 6,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 11440,
        "cache_hit_tokens": 8832,
        "cache_miss_tokens": 2608,
        "output_tokens": 283,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.772028,
        "total_tokens": 11723
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 4,
        "repeat_step": 5,
        "period": 1,
        "tool": "check_graspable",
        "fingerprint": "509a08a99a660b9daf6a09788f9c0ccd32f3ba7fa0b4bb7e56f8cfc8bbafbda5"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 5 步在相同状态下重复了第 4 步的 check_graspable 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 2,
      "planFailures": 2,
      "moves": 1,
      "scored": true
    },
    "48-1": {
      "n": 48,
      "level": 1,
      "required": 1,
      "steps": 3,
      "tools": 8,
      "delivered": 1,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "蓝色 19 号",
          "result": "已交付",
          "step": 3,
          "track": "T18",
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
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 3,
          "tool": "execute_skill",
          "skill": "GraspAndVerify",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1
        }
      ],
      "lastFailure": null,
      "recordedActions": 1,
      "seconds": 18.583,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 4,
        "measured": 4,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 6416,
        "cache_hit_tokens": 5248,
        "cache_miss_tokens": 1168,
        "output_tokens": 159,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.817955,
        "total_tokens": 6575
      },
      "auditOk": true,
      "parsed": true,
      "success": true,
      "loop": null,
      "status": "SUCCESS",
      "stopType": "success",
      "stopLabel": "已完成",
      "reason": "已按指令完成交付",
      "source": "full",
      "parallel": 8,
      "firstSuccess": true,
      "wrong": 0,
      "recoveries": 0,
      "planFailures": 0,
      "moves": 0,
      "scored": true
    },
    "48-2": {
      "n": 48,
      "level": 2,
      "required": 1,
      "steps": 7,
      "tools": 31,
      "delivered": 0,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "蓝色 2 号",
          "result": "已暂存",
          "step": 2,
          "track": "T10",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "绿色 14 号",
          "result": "已暂存",
          "step": 4,
          "track": "T09",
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
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T04",
            "blocker": "T09",
            "unlocked": 0
          }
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
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 2,
          "corridor": {
            "target": "T04",
            "blocker": "T09",
            "unlocked": 5
          }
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
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 7,
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "NO_FREE_SPACE",
      "recordedActions": 2,
      "seconds": 56.973,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 8,
        "measured": 8,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 15550,
        "cache_hit_tokens": 11776,
        "cache_miss_tokens": 3774,
        "output_tokens": 282,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.757299,
        "total_tokens": 15832
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 6,
        "repeat_step": 7,
        "period": 1,
        "tool": "check_graspable",
        "fingerprint": "e8277ebd078b2be98d013a8a3d38e32faff62a7220ca08e36de675fc0bc56933"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 7 步在相同状态下重复了第 6 步的 check_graspable 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 4,
      "planFailures": 4,
      "moves": 2,
      "scored": true
    },
    "48-3": {
      "n": 48,
      "level": 3,
      "required": 1,
      "steps": 11,
      "tools": 59,
      "delivered": 0,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "绿色 14 号",
          "result": "已暂存",
          "step": 2,
          "track": "T09",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "银色 16 号",
          "result": "未能提起零件",
          "step": 4,
          "track": "T14",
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
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T08",
            "blocker": "T09",
            "unlocked": 0
          }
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
          "skill": "PickOrExpose",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 2,
          "corridor": {
            "target": "T08",
            "blocker": "T14",
            "unlocked": 0
          }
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
          "skill": "PickOrExpose",
          "ok": false,
          "code": "TRANSFER_UNREACHABLE",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T08",
            "blocker": "T10",
            "unlocked": 0
          }
        },
        {
          "step": 7,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 8,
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
          "step": 9,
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
          "action": null,
          "corridor": {
            "target": "T08",
            "blocker": "T10",
            "unlocked": 0
          }
        },
        {
          "step": 10,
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
          "action": null,
          "corridor": {
            "target": "T08",
            "blocker": "T10",
            "unlocked": 0
          }
        },
        {
          "step": 11,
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
          "action": null,
          "corridor": {
            "target": "T08",
            "blocker": "T10",
            "unlocked": 0
          }
        }
      ],
      "lastFailure": "GRIPPER_BLOCKED",
      "recordedActions": 2,
      "seconds": 69.384,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 12,
        "measured": 12,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 26691,
        "cache_hit_tokens": 18304,
        "cache_miss_tokens": 8387,
        "output_tokens": 457,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.685774,
        "total_tokens": 27148
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 10,
        "repeat_step": 11,
        "period": 1,
        "tool": "execute_skill",
        "fingerprint": "2a602db94d96edcff79b382a50c3f4b39bc8511d6a88a7dde5b4bb3654472293"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 11 步在相同状态下重复了第 10 步的 execute_skill 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 16,
      "planFailures": 16,
      "moves": 2,
      "scored": true
    },
    "48-4": {
      "n": 48,
      "level": 4,
      "required": 1,
      "steps": 17,
      "tools": 61,
      "delivered": 0,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "橙色 1 号",
          "result": "已暂存",
          "step": 2,
          "track": "T31",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "框内拨动",
          "object": "白色 826 号",
          "result": "已拨动",
          "step": 4,
          "track": "T37",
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
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T33",
            "blocker": "T26",
            "unlocked": 0
          }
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
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "execute_push"
          ],
          "action": 2,
          "corridor": {
            "target": "T33",
            "blocker": "T26",
            "unlocked": 0
          }
        },
        {
          "step": 5,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 6,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": false,
          "code": "TRANSFER_UNREACHABLE",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T33",
            "blocker": "T37",
            "unlocked": 1
          }
        },
        {
          "step": 7,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 8,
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
          "step": 9,
          "tool": "execute_skill",
          "skill": "PushOrRemove",
          "ok": false,
          "code": "TRANSFER_UNREACHABLE",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick"
          ],
          "action": null
        },
        {
          "step": 10,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 11,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 12,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": false,
          "code": "TRANSFER_UNREACHABLE",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T33",
            "blocker": "T37",
            "unlocked": 1
          }
        },
        {
          "step": 13,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 14,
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
          "step": 15,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 16,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": false,
          "code": "TRANSFER_UNREACHABLE",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T33",
            "blocker": "T37",
            "unlocked": 1
          }
        },
        {
          "step": 17,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "TRANSFER_UNREACHABLE",
      "recordedActions": 2,
      "seconds": 65.466,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 18,
        "measured": 18,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 36656,
        "cache_hit_tokens": 28416,
        "cache_miss_tokens": 8240,
        "output_tokens": 579,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.775207,
        "total_tokens": 37235
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 13,
        "repeat_step": 17,
        "period": 4,
        "tool": "query_inventory",
        "fingerprint": "f05053f48a46f8ec5acfb3d77e1f53ef4dadf0be71dca454d73b9ed46714b3ca"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 17 步在相同状态下重复了第 13 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 4 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 14,
      "planFailures": 14,
      "moves": 2,
      "scored": true
    },
    "48-5": {
      "n": 48,
      "level": 5,
      "required": 2,
      "steps": 6,
      "tools": 15,
      "delivered": 1,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "蓝色 19 号",
          "result": "已交付",
          "step": 3,
          "track": "T18",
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
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 3,
          "tool": "execute_skill",
          "skill": "GraspAndVerify",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1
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
        },
        {
          "step": 5,
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 6,
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": null,
      "recordedActions": 1,
      "seconds": 24.093,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 7,
        "measured": 7,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 13202,
        "cache_hit_tokens": 10240,
        "cache_miss_tokens": 2962,
        "output_tokens": 265,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.77564,
        "total_tokens": 13467
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 5,
        "repeat_step": 6,
        "period": 1,
        "tool": "check_graspable",
        "fingerprint": "eb999021eab52301da574fb3845ccf868f06fb7b0af8506eb27905334cb49c87"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 6 步在相同状态下重复了第 5 步的 check_graspable 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 0,
      "planFailures": 0,
      "moves": 0,
      "scored": true
    },
    "48-6": {
      "n": 48,
      "level": 6,
      "required": 1,
      "steps": 16,
      "tools": 54,
      "delivered": 0,
      "actions": [
        {
          "name": "框内拨动",
          "object": "橙色 19 号",
          "result": "已拨动",
          "step": 2,
          "track": "T16",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "框内拨动",
          "object": "蓝色 3 号",
          "result": "已拨动",
          "step": 10,
          "track": "T27",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "黄色 15 号",
          "result": "已暂存",
          "step": 13,
          "track": "T22",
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
            "plan_push",
            "execute_push"
          ],
          "action": 1,
          "corridor": {
            "target": "T19",
            "blocker": "T16",
            "unlocked": 0
          }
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
          "action": null,
          "corridor": {
            "target": "T19",
            "blocker": "T16",
            "unlocked": 0
          }
        },
        {
          "step": 5,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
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
          "action": null,
          "corridor": {
            "target": "T19",
            "blocker": "T16",
            "unlocked": 0
          }
        },
        {
          "step": 8,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 9,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 10,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "execute_push"
          ],
          "action": 2,
          "corridor": {
            "target": "T19",
            "blocker": "T16",
            "unlocked": 0
          }
        },
        {
          "step": 11,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 12,
          "tool": "get_object_state",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 13,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 3,
          "corridor": {
            "target": "T19",
            "blocker": "T22",
            "unlocked": 0
          }
        },
        {
          "step": 14,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 15,
          "tool": "get_object_state",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 16,
          "tool": "get_object_state",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "NO_FREE_SPACE",
      "recordedActions": 3,
      "seconds": 80.216,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 17,
        "measured": 17,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 34800,
        "cache_hit_tokens": 25728,
        "cache_miss_tokens": 9072,
        "output_tokens": 579,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.73931,
        "total_tokens": 35379
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 15,
        "repeat_step": 16,
        "period": 1,
        "tool": "get_object_state",
        "fingerprint": "0ea8633089416a647fa4c9769b652ef9dd86a12857e91fb898154dc8e65a9636"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 16 步在相同状态下重复了第 15 步的 get_object_state 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 10,
      "planFailures": 10,
      "moves": 3,
      "scored": true
    },
    "48-7": {
      "n": 48,
      "level": 7,
      "required": 2,
      "steps": 22,
      "tools": 56,
      "delivered": 0,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "黄色 19 号",
          "result": "未能提起零件",
          "step": 2,
          "track": "T06",
          "code": "LIFT_FAILED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "黑色 4 号",
          "result": "已暂存",
          "step": 10,
          "track": "T05",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "框内拨动",
          "object": "橙色 19 号",
          "result": "已拨动",
          "step": 15,
          "track": "T16",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "银色 19 号",
          "result": "未能提起零件",
          "step": 18,
          "track": "T15",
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
          "skill": "RetryTarget",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T06",
            "blocker": "T05",
            "unlocked": 8
          }
        },
        {
          "step": 4,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 5,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 6,
          "tool": "execute_skill",
          "skill": "RetryTarget",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T06",
            "blocker": "T05",
            "unlocked": 8
          }
        },
        {
          "step": 7,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 8,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 9,
          "tool": "execute_skill",
          "skill": "RetryTarget",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T06",
            "blocker": "T05",
            "unlocked": 8
          }
        },
        {
          "step": 10,
          "tool": "execute_skill",
          "skill": "PushOrRemove",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 2
        },
        {
          "step": 11,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 12,
          "tool": "execute_skill",
          "skill": "RetryTarget",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T06",
            "blocker": "T16",
            "unlocked": 35
          }
        },
        {
          "step": 13,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 14,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 15,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "execute_push"
          ],
          "action": 3,
          "corridor": {
            "target": "T06",
            "blocker": "T16",
            "unlocked": 35
          }
        },
        {
          "step": 16,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 17,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 18,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 4,
          "corridor": {
            "target": "T06",
            "blocker": "T16",
            "unlocked": 41
          }
        },
        {
          "step": 19,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 20,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 21,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 22,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "LIFT_FAILED",
      "recordedActions": 4,
      "seconds": 91.622,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 23,
        "measured": 23,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 51160,
        "cache_hit_tokens": 38016,
        "cache_miss_tokens": 13144,
        "output_tokens": 693,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.743081,
        "total_tokens": 51853
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 20,
        "repeat_step": 22,
        "period": 2,
        "tool": "query_inventory",
        "fingerprint": "0600812cc49d5b1381db6dcecba764a2893ede75b906e3ab1775d96e72052923"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 22 步在相同状态下重复了第 20 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 2 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 10,
      "planFailures": 8,
      "moves": 3,
      "scored": true
    },
    "48-8": {
      "n": 48,
      "level": 8,
      "required": 3,
      "steps": 26,
      "tools": 105,
      "delivered": 2,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "蓝色 2 号",
          "result": "已暂存",
          "step": 2,
          "track": "T10",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "绿色 14 号",
          "result": "已暂存",
          "step": 4,
          "track": "T09",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "抓取并放入目标框",
          "object": "蓝色 16 号",
          "result": "已交付",
          "step": 7,
          "track": "T04",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "白色 826 号",
          "result": "已暂存",
          "step": 9,
          "track": "T37",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "黄色 13 号",
          "result": "未能提起零件",
          "step": 11,
          "track": "T26",
          "code": "LIFT_FAILED",
          "frames": 288,
          "seconds": 9.5583
        },
        {
          "name": "抓取并放入目标框",
          "object": "银色 14 号",
          "result": "已交付",
          "step": 13,
          "track": "T33",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "框内拨动",
          "object": "橙色 19 号",
          "result": "已拨动",
          "step": 15,
          "track": "T16",
          "code": "MOVED",
          "frames": 155,
          "seconds": 5.1083
        },
        {
          "name": "移至暂存区",
          "object": "红色 13 号",
          "result": "未能提起零件",
          "step": 17,
          "track": "T24",
          "code": "LIFT_FAILED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "框内拨动",
          "object": "橙色 19 号",
          "result": "拨动未达到位移要求",
          "step": 20,
          "track": "T16",
          "code": "NO_EFFECT",
          "frames": 155,
          "seconds": 5.1083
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
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T04",
            "blocker": "T09",
            "unlocked": 0
          }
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
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 2,
          "corridor": {
            "target": "T04",
            "blocker": "T09",
            "unlocked": 5
          }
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
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 7,
          "tool": "execute_skill",
          "skill": "GraspAndVerify",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "plan_pick",
            "execute_grasp"
          ],
          "action": 3
        },
        {
          "step": 8,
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
          "step": 9,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 4,
          "corridor": {
            "target": "T33",
            "blocker": "T26",
            "unlocked": 0
          }
        },
        {
          "step": 10,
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
          "step": 11,
          "tool": "execute_skill",
          "skill": "PushOrRemove",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 5
        },
        {
          "step": 12,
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
          "step": 13,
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
          "action": 6
        },
        {
          "step": 14,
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
          "step": 15,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "execute_push"
          ],
          "action": 7,
          "corridor": {
            "target": "T19",
            "blocker": "T22",
            "unlocked": 0
          }
        },
        {
          "step": 16,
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
          "step": 17,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 8,
          "corridor": {
            "target": "T19",
            "blocker": "T16",
            "unlocked": 0
          }
        },
        {
          "step": 18,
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
          "step": 19,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 20,
          "tool": "execute_skill",
          "skill": "PushOrRemove",
          "ok": false,
          "code": "NO_EFFECT",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "execute_push"
          ],
          "action": 9
        },
        {
          "step": 21,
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
          "step": 22,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 23,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 24,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 25,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 26,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "NO_EFFECT",
      "recordedActions": 9,
      "seconds": 139.224,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 27,
        "measured": 27,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 58722,
        "cache_hit_tokens": 43392,
        "cache_miss_tokens": 15330,
        "output_tokens": 943,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.738939,
        "total_tokens": 59665
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 25,
        "repeat_step": 26,
        "period": 1,
        "tool": "query_inventory",
        "fingerprint": "b298552d0ca0ce0b4ccfbebadc232db30701f722cd5dad89788d48f9654c610d"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 26 步在相同状态下重复了第 25 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 13,
      "planFailures": 10,
      "moves": 7,
      "scored": true
    },
    "56-1": {
      "n": 56,
      "level": 1,
      "required": 1,
      "steps": 3,
      "tools": 7,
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
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 3,
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": null,
      "recordedActions": 0,
      "seconds": 2.979,
      "available": true,
      "media": "orbit",
      "model": "deepseek-flash",
      "usage": {
        "responses": 4,
        "measured": 4,
        "retries": 1,
        "rejected": 0,
        "input_tokens": 6484,
        "cache_hit_tokens": 5248,
        "cache_miss_tokens": 1236,
        "output_tokens": 141,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.809377,
        "total_tokens": 6625
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 2,
        "repeat_step": 3,
        "period": 1,
        "tool": "check_graspable",
        "fingerprint": "b17114c6a88987ed3c7649ac64aacc73866efdeb0bf6e22fe8770e84c3aa4de3"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 3 步在相同状态下重复了第 2 步的 check_graspable 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "recordings",
      "parallel": 2,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 0,
      "planFailures": 0,
      "moves": 0,
      "scored": true
    },
    "56-2": {
      "n": 56,
      "level": 2,
      "required": 1,
      "steps": 7,
      "tools": 31,
      "delivered": 0,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "蓝色 2 号",
          "result": "已暂存",
          "step": 2,
          "track": "T11",
          "code": "MOVED",
          "frames": 288,
          "seconds": 9.5583
        },
        {
          "name": "移至暂存区",
          "object": "绿色 14 号",
          "result": "已暂存",
          "step": 4,
          "track": "T12",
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
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T06",
            "blocker": "T11",
            "unlocked": 0
          }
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
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 2,
          "corridor": {
            "target": "T06",
            "blocker": "T12",
            "unlocked": 9
          }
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
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 7,
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "NO_FREE_SPACE",
      "recordedActions": 2,
      "seconds": 47.892,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 8,
        "measured": 8,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 15895,
        "cache_hit_tokens": 11648,
        "cache_miss_tokens": 4247,
        "output_tokens": 282,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.732809,
        "total_tokens": 16177
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 6,
        "repeat_step": 7,
        "period": 1,
        "tool": "check_graspable",
        "fingerprint": "3559c3ef0bef8a1f36ad9a639380876794e5a946c59f517ce6142c7b6346480a"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 7 步在相同状态下重复了第 6 步的 check_graspable 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 7,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 4,
      "planFailures": 4,
      "moves": 2,
      "scored": true
    },
    "56-3": {
      "n": 56,
      "level": 3,
      "required": 1,
      "steps": 17,
      "tools": 72,
      "delivered": 0,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "绿色 14 号",
          "result": "已暂存",
          "step": 2,
          "track": "T12",
          "code": "MOVED",
          "frames": 288,
          "seconds": 9.5583
        },
        {
          "name": "移至暂存区",
          "object": "银色 16 号",
          "result": "未能提起零件",
          "step": 4,
          "track": "T16",
          "code": "LIFT_FAILED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "银色 16 号",
          "result": "未能提起零件",
          "step": 11,
          "track": "T16",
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
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T09",
            "blocker": "T12",
            "unlocked": 0
          }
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
          "skill": "PickOrExpose",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 2,
          "corridor": {
            "target": "T09",
            "blocker": "T16",
            "unlocked": 0
          }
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
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 7,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": false,
          "code": "TRANSFER_UNREACHABLE",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T09",
            "blocker": "T11",
            "unlocked": 0
          }
        },
        {
          "step": 8,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 9,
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
          "step": 10,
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
          "action": null,
          "corridor": {
            "target": "T09",
            "blocker": "T11",
            "unlocked": 0
          }
        },
        {
          "step": 11,
          "tool": "execute_skill",
          "skill": "TryNextBlocker",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 3
        },
        {
          "step": 12,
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
          "step": 13,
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
          "action": null,
          "corridor": {
            "target": "T09",
            "blocker": "T11",
            "unlocked": 0
          }
        },
        {
          "step": 14,
          "tool": "execute_skill",
          "skill": "ExposeByRemoval",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "plan_pick"
          ],
          "action": null
        },
        {
          "step": 15,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 16,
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
          "action": null,
          "corridor": {
            "target": "T09",
            "blocker": "T11",
            "unlocked": 0
          }
        },
        {
          "step": 17,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "GRIPPER_BLOCKED",
      "recordedActions": 3,
      "seconds": 75.082,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 18,
        "measured": 18,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 42503,
        "cache_hit_tokens": 29312,
        "cache_miss_tokens": 13191,
        "output_tokens": 615,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.689645,
        "total_tokens": 43118
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 15,
        "repeat_step": 17,
        "period": 2,
        "tool": "query_inventory",
        "fingerprint": "97309693f74433f6b1ab465c74cad29b2f4c97e9a8c7c06ad74f7edcc849b4ea"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 17 步在相同状态下重复了第 15 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 2 步的循环并终止本次任务",
      "source": "full",
      "parallel": 7,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 20,
      "planFailures": 18,
      "moves": 3,
      "scored": true
    },
    "56-4": {
      "n": 56,
      "level": 4,
      "required": 1,
      "steps": 10,
      "tools": 36,
      "delivered": 0,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "橙色 1 号",
          "result": "未能提起零件",
          "step": 2,
          "track": "T33",
          "code": "LIFT_FAILED",
          "frames": 288,
          "seconds": 9.5583
        },
        {
          "name": "移至暂存区",
          "object": "白色 826 号",
          "result": "未能提起零件",
          "step": 6,
          "track": "T41",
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
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T35",
            "blocker": "T29",
            "unlocked": 0
          }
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
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T35",
            "blocker": "T29",
            "unlocked": 2
          }
        },
        {
          "step": 5,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 6,
          "tool": "execute_skill",
          "skill": "ExposeByRemoval",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
            "plan_pick",
            "execute_grasp"
          ],
          "action": 2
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
        },
        {
          "step": 8,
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
          "step": 9,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 10,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "LIFT_FAILED",
      "recordedActions": 2,
      "seconds": 48.242,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 11,
        "measured": 11,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 22425,
        "cache_hit_tokens": 17280,
        "cache_miss_tokens": 5145,
        "output_tokens": 366,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.770569,
        "total_tokens": 22791
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 9,
        "repeat_step": 10,
        "period": 1,
        "tool": "query_inventory",
        "fingerprint": "30db6be8824b4b65572d6f2d55fff44c938570f78ffdf983499ba2a52f513d6f"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 10 步在相同状态下重复了第 9 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 7,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 5,
      "planFailures": 3,
      "moves": 2,
      "scored": true
    },
    "56-5": {
      "n": 56,
      "level": 5,
      "required": 2,
      "steps": 15,
      "tools": 52,
      "delivered": 1,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "橙色 19 号",
          "result": "已交付",
          "step": 3,
          "track": "T17",
          "code": "MOVED",
          "frames": 288,
          "seconds": 9.5583
        },
        {
          "name": "抓取并放入目标框",
          "object": "蓝色 19 号",
          "result": "未能提起零件",
          "step": 5,
          "track": "T22",
          "code": "LIFT_FAILED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "抓取并放入目标框",
          "object": "蓝色 19 号",
          "result": "未能提起零件",
          "step": 6,
          "track": "T22",
          "code": "LIFT_FAILED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "抓取并放入目标框",
          "object": "蓝色 19 号",
          "result": "未能提起零件",
          "step": 12,
          "track": "T22",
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
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 3,
          "tool": "execute_skill",
          "skill": "GraspAndVerify",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1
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
        },
        {
          "step": 5,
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
          "action": 2
        },
        {
          "step": 6,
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
          "action": 3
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
        },
        {
          "step": 8,
          "tool": "execute_skill",
          "skill": "TryNextBlocker",
          "ok": false,
          "code": "UNBOUND_TARGET",
          "primitives": [
            "check_target_identity"
          ],
          "action": null
        },
        {
          "step": 9,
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
          "step": 10,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 11,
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
          "step": 12,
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
          "action": 4
        },
        {
          "step": 13,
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
          "step": 14,
          "tool": "execute_skill",
          "skill": "TryNextBlocker",
          "ok": false,
          "code": "UNBOUND_TARGET",
          "primitives": [
            "check_target_identity"
          ],
          "action": null
        },
        {
          "step": 15,
          "tool": "execute_skill",
          "skill": "TryNextBlocker",
          "ok": false,
          "code": "UNBOUND_TARGET",
          "primitives": [
            "check_target_identity"
          ],
          "action": null
        }
      ],
      "lastFailure": "UNBOUND_TARGET",
      "recordedActions": 4,
      "seconds": 85.912,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 16,
        "measured": 16,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 35749,
        "cache_hit_tokens": 26368,
        "cache_miss_tokens": 9381,
        "output_tokens": 611,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.737587,
        "total_tokens": 36360
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 14,
        "repeat_step": 15,
        "period": 1,
        "tool": "execute_skill",
        "fingerprint": "0a7b0fe52f68179be80dd6a218158b55dcc6acebd3db6c64d0ff7a143d5e4e5d"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 15 步在相同状态下重复了第 14 步的 execute_skill 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 7,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 3,
      "planFailures": 0,
      "moves": 0,
      "scored": true
    },
    "56-6": {
      "n": 56,
      "level": 6,
      "required": 1,
      "steps": 11,
      "tools": 33,
      "delivered": 0,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "橙色 19 号",
          "result": "CONTACT_REJECTED",
          "step": 2,
          "track": "T17",
          "code": "CONTACT_REJECTED",
          "frames": 288,
          "seconds": 9.5583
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
          "code": "CONTACT_REJECTED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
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
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 5,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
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
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 8,
          "tool": "execute_skill",
          "skill": "PushOrRemove",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick"
          ],
          "action": null
        },
        {
          "step": 9,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 10,
          "tool": "execute_skill",
          "skill": "PushOrRemove",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick"
          ],
          "action": null
        },
        {
          "step": 11,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "GRIPPER_BLOCKED",
      "recordedActions": 1,
      "seconds": 31.362,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 12,
        "measured": 12,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 24785,
        "cache_hit_tokens": 19200,
        "cache_miss_tokens": 5585,
        "output_tokens": 380,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.774662,
        "total_tokens": 25165
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 9,
        "repeat_step": 11,
        "period": 2,
        "tool": "query_inventory",
        "fingerprint": "67024fbc0256487959f54ae2f7790a2b6bc0b12451e5fdd8942e6b1667c762f4"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 11 步在相同状态下重复了第 9 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 2 步的循环并终止本次任务",
      "source": "full",
      "parallel": 7,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 7,
      "planFailures": 6,
      "moves": 1,
      "scored": true
    },
    "56-7": {
      "n": 56,
      "level": 7,
      "required": 2,
      "steps": 19,
      "tools": 67,
      "delivered": 0,
      "actions": [
        {
          "name": "框内拨动",
          "object": "黑色 4 号",
          "result": "已拨动",
          "step": 2,
          "track": "T13",
          "code": "MOVED",
          "frames": 288,
          "seconds": 9.5583
        },
        {
          "name": "框内拨动",
          "object": "蓝色 3 号",
          "result": "已拨动",
          "step": 4,
          "track": "T04",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "框内拨动",
          "object": "橙色 19 号",
          "result": "已拨动",
          "step": 6,
          "track": "T17",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "黑色 4 号",
          "result": "已暂存",
          "step": 8,
          "track": "T01",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "抓取并放入目标框",
          "object": "黄色 19 号",
          "result": "未能提起零件",
          "step": 11,
          "track": "T08",
          "code": "LIFT_FAILED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "抓取并放入目标框",
          "object": "黄色 19 号",
          "result": "未能提起零件",
          "step": 12,
          "track": "T08",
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
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "execute_push"
          ],
          "action": 1,
          "corridor": {
            "target": "T08",
            "blocker": "T04",
            "unlocked": 0
          }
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
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "execute_push"
          ],
          "action": 2,
          "corridor": {
            "target": "T08",
            "blocker": "T04",
            "unlocked": 1
          }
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
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "execute_push"
          ],
          "action": 3,
          "corridor": {
            "target": "T08",
            "blocker": "T04",
            "unlocked": 0
          }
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
        },
        {
          "step": 8,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 4,
          "corridor": {
            "target": "T08",
            "blocker": "T01",
            "unlocked": 0
          }
        },
        {
          "step": 9,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 10,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 11,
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
          "action": 5
        },
        {
          "step": 12,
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
          "action": 6
        },
        {
          "step": 13,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 14,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 15,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 16,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 17,
          "tool": "execute_skill",
          "skill": "RetryTarget",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T08",
            "blocker": "T17",
            "unlocked": 7
          }
        },
        {
          "step": 18,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 19,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "GRIPPER_BLOCKED",
      "recordedActions": 6,
      "seconds": 109.118,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 20,
        "measured": 20,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 44467,
        "cache_hit_tokens": 32000,
        "cache_miss_tokens": 12467,
        "output_tokens": 650,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.719635,
        "total_tokens": 45117
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 18,
        "repeat_step": 19,
        "period": 1,
        "tool": "query_inventory",
        "fingerprint": "21070374317480d0511838b94eff84140b452beea966c7b1ac96085c808bb6de"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 19 步在相同状态下重复了第 18 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 7,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 8,
      "planFailures": 6,
      "moves": 4,
      "scored": true
    },
    "56-8": {
      "n": 56,
      "level": 8,
      "required": 3,
      "steps": 13,
      "tools": 48,
      "delivered": 1,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "蓝色 2 号",
          "result": "已暂存",
          "step": 2,
          "track": "T11",
          "code": "MOVED",
          "frames": 288,
          "seconds": 9.5583
        },
        {
          "name": "移至暂存区",
          "object": "绿色 14 号",
          "result": "已暂存",
          "step": 4,
          "track": "T12",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "抓取并放入目标框",
          "object": "蓝色 16 号",
          "result": "已交付",
          "step": 7,
          "track": "T06",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "黄色 13 号",
          "result": "已暂存",
          "step": 10,
          "track": "T29",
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
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T06",
            "blocker": "T11",
            "unlocked": 0
          }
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
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 2,
          "corridor": {
            "target": "T06",
            "blocker": "T12",
            "unlocked": 9
          }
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
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 7,
          "tool": "execute_skill",
          "skill": "GraspAndVerify",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "plan_pick",
            "execute_grasp"
          ],
          "action": 3
        },
        {
          "step": 8,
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
          "step": 9,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 10,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 4,
          "corridor": {
            "target": "T35",
            "blocker": "T29",
            "unlocked": 0
          }
        },
        {
          "step": 11,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 12,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 13,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "NO_FREE_SPACE",
      "recordedActions": 4,
      "seconds": 85.293,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 14,
        "measured": 14,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 30737,
        "cache_hit_tokens": 22016,
        "cache_miss_tokens": 8721,
        "output_tokens": 511,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.71627,
        "total_tokens": 31248
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 12,
        "repeat_step": 13,
        "period": 1,
        "tool": "query_inventory",
        "fingerprint": "dea082d307bbb089955f18d5c51105195f50e94828e1f7247d770082ed39a83c"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 13 步在相同状态下重复了第 12 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 7,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 6,
      "planFailures": 6,
      "moves": 3,
      "scored": true
    },
    "64-1": {
      "n": 64,
      "level": 1,
      "required": 1,
      "steps": 2,
      "tools": 10,
      "delivered": 1,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "橙色 19 号",
          "result": "已交付",
          "step": 2,
          "track": "T22",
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
      "seconds": 38.575,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 3,
        "measured": 3,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 4451,
        "cache_hit_tokens": 3456,
        "cache_miss_tokens": 995,
        "output_tokens": 139,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.776455,
        "total_tokens": 4590
      },
      "auditOk": true,
      "parsed": true,
      "success": true,
      "loop": null,
      "status": "SUCCESS",
      "stopType": "success",
      "stopLabel": "已完成",
      "reason": "已按指令完成交付",
      "source": "full",
      "parallel": 8,
      "firstSuccess": true,
      "wrong": 0,
      "recoveries": 0,
      "planFailures": 0,
      "moves": 0,
      "scored": true
    },
    "64-2": {
      "n": 64,
      "level": 2,
      "required": 1,
      "steps": 7,
      "tools": 26,
      "delivered": 0,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "黑色 27 号",
          "result": "已暂存",
          "step": 2,
          "track": "T09",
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
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T05",
            "blocker": "T15",
            "unlocked": 0
          }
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
          "skill": "PickOrExpose",
          "ok": false,
          "code": "TRANSFER_UNREACHABLE",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T05",
            "blocker": "T14",
            "unlocked": 0
          }
        },
        {
          "step": 5,
          "tool": "execute_skill",
          "skill": "ExposeByRemoval",
          "ok": false,
          "code": "TRANSFER_UNREACHABLE",
          "primitives": [
            "plan_pick"
          ],
          "action": null
        },
        {
          "step": 6,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 7,
          "tool": "execute_skill",
          "skill": "ExposeByRemoval",
          "ok": false,
          "code": "TRANSFER_UNREACHABLE",
          "primitives": [
            "plan_pick"
          ],
          "action": null
        }
      ],
      "lastFailure": "TRANSFER_UNREACHABLE",
      "recordedActions": 1,
      "seconds": 45.154,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 8,
        "measured": 8,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 15626,
        "cache_hit_tokens": 11904,
        "cache_miss_tokens": 3722,
        "output_tokens": 301,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.761807,
        "total_tokens": 15927
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 5,
        "repeat_step": 7,
        "period": 2,
        "tool": "execute_skill",
        "fingerprint": "031d23c2fff369c7f8558fd31fc02fa7ec3ecd5f37a1c46088ce33f9e3fbba1f"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 7 步在相同状态下重复了第 5 步的 execute_skill 操作，参数及有效回执也相同。系统判定出现周期为 2 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 6,
      "planFailures": 7,
      "moves": 1,
      "scored": true
    },
    "64-3": {
      "n": 64,
      "level": 3,
      "required": 1,
      "steps": 18,
      "tools": 81,
      "delivered": 0,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "绿色 14 号",
          "result": "已暂存",
          "step": 2,
          "track": "T14",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "黑色 13 号",
          "result": "未能提起零件",
          "step": 4,
          "track": "T26",
          "code": "LIFT_FAILED",
          "frames": 308,
          "seconds": 10.225
        },
        {
          "name": "移至暂存区",
          "object": "银色 16 号",
          "result": "未能提起零件",
          "step": 6,
          "track": "T19",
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
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T11",
            "blocker": "T14",
            "unlocked": 0
          }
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
          "skill": "PickOrExpose",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 2,
          "corridor": {
            "target": "T11",
            "blocker": "T19",
            "unlocked": 0
          }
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
          "skill": "PushOrRemove",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 3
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
        },
        {
          "step": 8,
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
          "step": 9,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": false,
          "code": "TRANSFER_UNREACHABLE",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T11",
            "blocker": "T19",
            "unlocked": 0
          }
        },
        {
          "step": 10,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 11,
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
          "step": 12,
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
          "action": null,
          "corridor": {
            "target": "T11",
            "blocker": "T19",
            "unlocked": 0
          }
        },
        {
          "step": 13,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 14,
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
          "step": 15,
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
          "action": null,
          "corridor": {
            "target": "T11",
            "blocker": "T19",
            "unlocked": 0
          }
        },
        {
          "step": 16,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 17,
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
          "action": null,
          "corridor": {
            "target": "T11",
            "blocker": "T19",
            "unlocked": 0
          }
        },
        {
          "step": 18,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "GRIPPER_BLOCKED",
      "recordedActions": 3,
      "seconds": 96.215,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 19,
        "measured": 19,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 42736,
        "cache_hit_tokens": 30976,
        "cache_miss_tokens": 11760,
        "output_tokens": 662,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.724822,
        "total_tokens": 43398
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 16,
        "repeat_step": 18,
        "period": 2,
        "tool": "query_inventory",
        "fingerprint": "53688330e78ee8a6655fc79891497c1963db19f26ccd0b1dfbd0339533702c36"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 18 步在相同状态下重复了第 16 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 2 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 19,
      "planFailures": 17,
      "moves": 3,
      "scored": true
    },
    "64-4": {
      "n": 64,
      "level": 4,
      "required": 1,
      "steps": 12,
      "tools": 40,
      "delivered": 0,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "白色 826 号",
          "result": "未能提起零件",
          "step": 2,
          "track": "T44",
          "code": "LIFT_FAILED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "黄色 13 号",
          "result": "未能提起零件",
          "step": 4,
          "track": "T33",
          "code": "LIFT_FAILED",
          "frames": 308,
          "seconds": 10.225
        },
        {
          "name": "移至暂存区",
          "object": "白色 826 号",
          "result": "未能提起零件",
          "step": 10,
          "track": "T44",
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
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T40",
            "blocker": "T33",
            "unlocked": 0
          }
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
          "skill": "PushOrRemove",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
            "check_target_identity",
            "plan_push",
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
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 7,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 8,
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
          "step": 9,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 10,
          "tool": "execute_skill",
          "skill": "TryNextBlocker",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 3
        },
        {
          "step": 11,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 12,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "LIFT_FAILED",
      "recordedActions": 3,
      "seconds": 84.966,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 13,
        "measured": 13,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 26796,
        "cache_hit_tokens": 19968,
        "cache_miss_tokens": 6828,
        "output_tokens": 416,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.745186,
        "total_tokens": 27212
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 11,
        "repeat_step": 12,
        "period": 1,
        "tool": "query_inventory",
        "fingerprint": "22a5c8a5d50fbda136397649a7e8f4ef7327a69cb62ccf4b643853150eb26ed3"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 12 步在相同状态下重复了第 11 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 7,
      "planFailures": 4,
      "moves": 3,
      "scored": true
    },
    "64-5": {
      "n": 64,
      "level": 5,
      "required": 2,
      "steps": 5,
      "tools": 17,
      "delivered": 1,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "橙色 19 号",
          "result": "已交付",
          "step": 2,
          "track": "T22",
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
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        },
        {
          "step": 5,
          "tool": "check_graspable",
          "skill": null,
          "ok": true,
          "code": "FEASIBLE",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": null,
      "recordedActions": 1,
      "seconds": 40.387,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 6,
        "measured": 6,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 11382,
        "cache_hit_tokens": 8576,
        "cache_miss_tokens": 2806,
        "output_tokens": 245,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.75347,
        "total_tokens": 11627
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 4,
        "repeat_step": 5,
        "period": 1,
        "tool": "check_graspable",
        "fingerprint": "6f3b0487a533f3413f47396693dc6cd6cc5a0dcd91954f664e6e627a06e3bef2"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 5 步在相同状态下重复了第 4 步的 check_graspable 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 0,
      "planFailures": 0,
      "moves": 0,
      "scored": true
    },
    "64-6": {
      "n": 64,
      "level": 6,
      "required": 1,
      "steps": 13,
      "tools": 34,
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
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 4,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 5,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 6,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 7,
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
          "action": null,
          "corridor": {
            "target": "T24",
            "blocker": "T22",
            "unlocked": 0
          }
        },
        {
          "step": 8,
          "tool": "execute_skill",
          "skill": "TryNextBlocker",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick"
          ],
          "action": null
        },
        {
          "step": 9,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 10,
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
          "action": null,
          "corridor": {
            "target": "T24",
            "blocker": "T22",
            "unlocked": 0
          }
        },
        {
          "step": 11,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 12,
          "tool": "execute_skill",
          "skill": "ExposeByRemoval",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "plan_pick"
          ],
          "action": null
        },
        {
          "step": 13,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "GRIPPER_BLOCKED",
      "recordedActions": 0,
      "seconds": 25.977,
      "available": true,
      "media": "orbit",
      "model": "deepseek-flash",
      "usage": {
        "responses": 14,
        "measured": 14,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 27844,
        "cache_hit_tokens": 22400,
        "cache_miss_tokens": 5444,
        "output_tokens": 444,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.804482,
        "total_tokens": 28288
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 11,
        "repeat_step": 13,
        "period": 2,
        "tool": "query_inventory",
        "fingerprint": "3f3c83e0f5c5916063d2ee02665b5939224ecc059bb97d0ed931163831edad81"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 13 步在相同状态下重复了第 11 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 2 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 12,
      "planFailures": 12,
      "moves": 0,
      "scored": true
    },
    "64-7": {
      "n": 64,
      "level": 7,
      "required": 2,
      "steps": 19,
      "tools": 55,
      "delivered": 0,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "蓝色 3 号",
          "result": "已暂存",
          "step": 5,
          "track": "T03",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "黑色 4 号",
          "result": "CONTACT_REJECTED",
          "step": 8,
          "track": "T01",
          "code": "CONTACT_REJECTED",
          "frames": 308,
          "seconds": 10.225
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
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T06",
            "blocker": "T03",
            "unlocked": 0
          }
        },
        {
          "step": 3,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 4,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 5,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T06",
            "blocker": "T03",
            "unlocked": 0
          }
        },
        {
          "step": 6,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 7,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 8,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": false,
          "code": "CONTACT_REJECTED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 2,
          "corridor": {
            "target": "T06",
            "blocker": "T16",
            "unlocked": 0
          }
        },
        {
          "step": 9,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 10,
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
          "action": null,
          "corridor": {
            "target": "T06",
            "blocker": "T22",
            "unlocked": 0
          }
        },
        {
          "step": 11,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 12,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 13,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 14,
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
          "action": null,
          "corridor": {
            "target": "T06",
            "blocker": "T22",
            "unlocked": 0
          }
        },
        {
          "step": 15,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 16,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 17,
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
          "action": null,
          "corridor": {
            "target": "T06",
            "blocker": "T22",
            "unlocked": 0
          }
        },
        {
          "step": 18,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 19,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "GRIPPER_BLOCKED",
      "recordedActions": 2,
      "seconds": 74.135,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 20,
        "measured": 20,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 43093,
        "cache_hit_tokens": 31872,
        "cache_miss_tokens": 11221,
        "output_tokens": 622,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.73961,
        "total_tokens": 43715
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 18,
        "repeat_step": 19,
        "period": 1,
        "tool": "query_inventory",
        "fingerprint": "d96ef4abdc4848c3e493ea9f4146ff620cf79f4ba10f263b97d685538436f547"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 19 步在相同状态下重复了第 18 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 17,
      "planFailures": 16,
      "moves": 2,
      "scored": true
    },
    "64-8": {
      "n": 64,
      "level": 8,
      "required": 3,
      "steps": 21,
      "tools": 85,
      "delivered": 1,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "黑色 27 号",
          "result": "已暂存",
          "step": 2,
          "track": "T09",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "蓝色 2 号",
          "result": "已暂存",
          "step": 4,
          "track": "T15",
          "code": "MOVED",
          "frames": 308,
          "seconds": 10.225
        },
        {
          "name": "移至暂存区",
          "object": "绿色 14 号",
          "result": "已暂存",
          "step": 6,
          "track": "T14",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "抓取并放入目标框",
          "object": "蓝色 16 号",
          "result": "已交付",
          "step": 8,
          "track": "T05",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "黄色 13 号",
          "result": "已暂存",
          "step": 10,
          "track": "T33",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "白色 826 号",
          "result": "未能提起零件",
          "step": 12,
          "track": "T44",
          "code": "LIFT_FAILED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "白色 826 号",
          "result": "未能提起零件",
          "step": 17,
          "track": "T44",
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
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T05",
            "blocker": "T15",
            "unlocked": 0
          }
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
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 2,
          "corridor": {
            "target": "T05",
            "blocker": "T15",
            "unlocked": 0
          }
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
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 3,
          "corridor": {
            "target": "T05",
            "blocker": "T14",
            "unlocked": 3
          }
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
        },
        {
          "step": 8,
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
          "action": 4
        },
        {
          "step": 9,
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
          "step": 10,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 5,
          "corridor": {
            "target": "T40",
            "blocker": "T33",
            "unlocked": 0
          }
        },
        {
          "step": 11,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 12,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 6,
          "corridor": {
            "target": "T40",
            "blocker": "T44",
            "unlocked": 0
          }
        },
        {
          "step": 13,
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
          "step": 14,
          "tool": "execute_skill",
          "skill": "RetryTarget",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T40",
            "blocker": "T28",
            "unlocked": 0
          }
        },
        {
          "step": 15,
          "tool": "execute_skill",
          "skill": "TryNextBlocker",
          "ok": false,
          "code": "UNBOUND_TARGET",
          "primitives": [
            "check_target_identity"
          ],
          "action": null
        },
        {
          "step": 16,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 17,
          "tool": "execute_skill",
          "skill": "PushOrRemove",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 7
        },
        {
          "step": 18,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 19,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 20,
          "tool": "execute_skill",
          "skill": "TryNextBlocker",
          "ok": false,
          "code": "UNBOUND_TARGET",
          "primitives": [
            "check_target_identity"
          ],
          "action": null
        },
        {
          "step": 21,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "UNBOUND_TARGET",
      "recordedActions": 7,
      "seconds": 142.984,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 22,
        "measured": 22,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 51101,
        "cache_hit_tokens": 36096,
        "cache_miss_tokens": 15005,
        "output_tokens": 794,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.706366,
        "total_tokens": 51895
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 19,
        "repeat_step": 21,
        "period": 2,
        "tool": "query_inventory",
        "fingerprint": "b7bbd39b38e9f1d7f53e0dc7cf8069a223a98f9821f6268cf0cf7b130b58985c"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 21 步在相同状态下重复了第 19 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 2 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 14,
      "planFailures": 12,
      "moves": 6,
      "scored": true
    },
    "72-1": {
      "n": 72,
      "level": 1,
      "required": 1,
      "steps": 2,
      "tools": 10,
      "delivered": 1,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "橙色 19 号",
          "result": "已交付",
          "step": 2,
          "track": "T24",
          "code": "MOVED",
          "frames": 288,
          "seconds": 9.5583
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
      "seconds": 45.611,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 3,
        "measured": 3,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 4495,
        "cache_hit_tokens": 3456,
        "cache_miss_tokens": 1039,
        "output_tokens": 139,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.768854,
        "total_tokens": 4634
      },
      "auditOk": true,
      "parsed": true,
      "success": true,
      "loop": null,
      "status": "SUCCESS",
      "stopType": "success",
      "stopLabel": "已完成",
      "reason": "已按指令完成交付",
      "source": "full",
      "parallel": 8,
      "firstSuccess": true,
      "wrong": 0,
      "recoveries": 0,
      "planFailures": 0,
      "moves": 0,
      "scored": true
    },
    "72-2": {
      "n": 72,
      "level": 2,
      "required": 1,
      "steps": 10,
      "tools": 42,
      "delivered": 1,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "黑色 27 号",
          "result": "已暂存",
          "step": 2,
          "track": "T11",
          "code": "MOVED",
          "frames": 288,
          "seconds": 9.5583
        },
        {
          "name": "移至暂存区",
          "object": "蓝色 2 号",
          "result": "已暂存",
          "step": 4,
          "track": "T16",
          "code": "MOVED",
          "frames": 288,
          "seconds": 9.5583
        },
        {
          "name": "移至暂存区",
          "object": "黑色 27 号",
          "result": "未能提起零件",
          "step": 6,
          "track": "T19",
          "code": "LIFT_FAILED",
          "frames": 288,
          "seconds": 9.5583
        },
        {
          "name": "移至暂存区",
          "object": "绿色 14 号",
          "result": "已暂存",
          "step": 8,
          "track": "T14",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "抓取并放入目标框",
          "object": "蓝色 16 号",
          "result": "已交付",
          "step": 10,
          "track": "T06",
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
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T06",
            "blocker": "T16",
            "unlocked": 0
          }
        },
        {
          "step": 3,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 4,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 2,
          "corridor": {
            "target": "T06",
            "blocker": "T16",
            "unlocked": 0
          }
        },
        {
          "step": 5,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 6,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 3,
          "corridor": {
            "target": "T06",
            "blocker": "T14",
            "unlocked": 4
          }
        },
        {
          "step": 7,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 8,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 4,
          "corridor": {
            "target": "T06",
            "blocker": "T14",
            "unlocked": 4
          }
        },
        {
          "step": 9,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 10,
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
          "action": 5
        }
      ],
      "lastFailure": "NO_FREE_SPACE",
      "recordedActions": 5,
      "seconds": 120.559,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 11,
        "measured": 11,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 22662,
        "cache_hit_tokens": 16000,
        "cache_miss_tokens": 6662,
        "output_tokens": 360,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.706028,
        "total_tokens": 23022
      },
      "auditOk": true,
      "parsed": true,
      "success": true,
      "loop": null,
      "status": "SUCCESS",
      "stopType": "success",
      "stopLabel": "已完成",
      "reason": "已按指令完成交付",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 9,
      "planFailures": 8,
      "moves": 4,
      "scored": true
    },
    "72-3": {
      "n": 72,
      "level": 3,
      "required": 1,
      "steps": 8,
      "tools": 31,
      "delivered": 0,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "黑色 27 号",
          "result": "未能提起零件",
          "step": 2,
          "track": "T19",
          "code": "LIFT_FAILED",
          "frames": 288,
          "seconds": 9.5583
        },
        {
          "name": "移至暂存区",
          "object": "绿色 14 号",
          "result": "未能提起零件",
          "step": 4,
          "track": "T14",
          "code": "LIFT_FAILED",
          "frames": 288,
          "seconds": 9.5583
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
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T09",
            "blocker": "T14",
            "unlocked": 0
          }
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
          "skill": "ExposeByRemoval",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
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
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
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
        },
        {
          "step": 8,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "LIFT_FAILED",
      "recordedActions": 2,
      "seconds": 83.351,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 9,
        "measured": 9,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 18429,
        "cache_hit_tokens": 13568,
        "cache_miss_tokens": 4861,
        "output_tokens": 314,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.736231,
        "total_tokens": 18743
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 6,
        "repeat_step": 8,
        "period": 2,
        "tool": "query_inventory",
        "fingerprint": "27992ca5ab3fcb66909c84f64f57e1e8ab38384369b67814a0ca9171db46a6bb"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 8 步在相同状态下重复了第 6 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 2 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 4,
      "planFailures": 2,
      "moves": 2,
      "scored": true
    },
    "72-4": {
      "n": 72,
      "level": 4,
      "required": 1,
      "steps": 17,
      "tools": 61,
      "delivered": 0,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "白色 826 号",
          "result": "未能提起零件",
          "step": 8,
          "track": "T51",
          "code": "LIFT_FAILED",
          "frames": 288,
          "seconds": 9.5583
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
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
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
        },
        {
          "step": 5,
          "tool": "execute_skill",
          "skill": "PushOrRemove",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick"
          ],
          "action": null
        },
        {
          "step": 6,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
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
        },
        {
          "step": 8,
          "tool": "execute_skill",
          "skill": "TryNextBlocker",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1
        },
        {
          "step": 9,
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
          "step": 10,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 11,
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
          "step": 12,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 13,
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
          "step": 14,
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
          "step": 15,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 16,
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
          "step": 17,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "GRIPPER_BLOCKED",
      "recordedActions": 1,
      "seconds": 68.597,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 18,
        "measured": 18,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 36781,
        "cache_hit_tokens": 28800,
        "cache_miss_tokens": 7981,
        "output_tokens": 624,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.783013,
        "total_tokens": 37405
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 15,
        "repeat_step": 17,
        "period": 2,
        "tool": "query_inventory",
        "fingerprint": "8187030107d1e623e4184387120e233c834ff38395714a0302b578a241e473e3"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 17 步在相同状态下重复了第 15 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 2 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 13,
      "planFailures": 12,
      "moves": 1,
      "scored": true
    },
    "72-5": {
      "n": 72,
      "level": 5,
      "required": 2,
      "steps": 5,
      "tools": 25,
      "delivered": 2,
      "actions": [
        {
          "name": "抓取并放入目标框",
          "object": "橙色 19 号",
          "result": "已交付",
          "step": 2,
          "track": "T24",
          "code": "MOVED",
          "frames": 288,
          "seconds": 9.5583
        },
        {
          "name": "抓取并放入目标框",
          "object": "蓝色 19 号",
          "result": "未能提起零件",
          "step": 4,
          "track": "T26",
          "code": "LIFT_FAILED",
          "frames": 288,
          "seconds": 9.5583
        },
        {
          "name": "抓取并放入目标框",
          "object": "蓝色 19 号",
          "result": "已交付",
          "step": 5,
          "track": "T26",
          "code": "MOVED",
          "frames": 288,
          "seconds": 9.5583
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
          "action": 2
        },
        {
          "step": 5,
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
          "action": 3
        }
      ],
      "lastFailure": "LIFT_FAILED",
      "recordedActions": 3,
      "seconds": 97.047,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 6,
        "measured": 6,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 11292,
        "cache_hit_tokens": 8064,
        "cache_miss_tokens": 3228,
        "output_tokens": 278,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.714134,
        "total_tokens": 11570
      },
      "auditOk": true,
      "parsed": true,
      "success": true,
      "loop": null,
      "status": "SUCCESS",
      "stopType": "success",
      "stopLabel": "已完成",
      "reason": "已按指令完成交付",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 1,
      "planFailures": 0,
      "moves": 0,
      "scored": true
    },
    "72-6": {
      "n": 72,
      "level": 6,
      "required": 1,
      "steps": 13,
      "tools": 29,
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
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 4,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 5,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 6,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 7,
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
          "action": null,
          "corridor": {
            "target": "T27",
            "blocker": "T24",
            "unlocked": 0
          }
        },
        {
          "step": 8,
          "tool": "execute_skill",
          "skill": "ExposeByRemoval",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "plan_pick"
          ],
          "action": null
        },
        {
          "step": 9,
          "tool": "execute_skill",
          "skill": "TryNextBlocker",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick"
          ],
          "action": null
        },
        {
          "step": 10,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 11,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 12,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 13,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "GRIPPER_BLOCKED",
      "recordedActions": 0,
      "seconds": 30.678,
      "available": true,
      "media": "orbit",
      "model": "deepseek-flash",
      "usage": {
        "responses": 14,
        "measured": 14,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 27815,
        "cache_hit_tokens": 22400,
        "cache_miss_tokens": 5415,
        "output_tokens": 427,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.805321,
        "total_tokens": 28242
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 11,
        "repeat_step": 13,
        "period": 2,
        "tool": "query_inventory",
        "fingerprint": "5b37cfbb9d913c2ccffa9f66d569dfa2e6a5d35450754143a46c873f66613193"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 13 步在相同状态下重复了第 11 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 2 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 9,
      "planFailures": 9,
      "moves": 0,
      "scored": true
    },
    "72-7": {
      "n": 72,
      "level": 7,
      "required": 2,
      "steps": 17,
      "tools": 40,
      "delivered": 0,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "蓝色 3 号",
          "result": "已暂存",
          "step": 5,
          "track": "T04",
          "code": "MOVED",
          "frames": 288,
          "seconds": 9.5583
        },
        {
          "name": "移至暂存区",
          "object": "黑色 4 号",
          "result": "CONTACT_REJECTED",
          "step": 9,
          "track": "T02",
          "code": "CONTACT_REJECTED",
          "frames": 288,
          "seconds": 9.5583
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
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T05",
            "blocker": "T04",
            "unlocked": 0
          }
        },
        {
          "step": 3,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 4,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 5,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T05",
            "blocker": "T04",
            "unlocked": 0
          }
        },
        {
          "step": 6,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 7,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 8,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 9,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": false,
          "code": "CONTACT_REJECTED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 2,
          "corridor": {
            "target": "T05",
            "blocker": "T15",
            "unlocked": 0
          }
        },
        {
          "step": 10,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 11,
          "tool": "execute_skill",
          "skill": "PushOrRemove",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick"
          ],
          "action": null
        },
        {
          "step": 12,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 13,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 14,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 15,
          "tool": "execute_skill",
          "skill": "TryNextBlocker",
          "ok": false,
          "code": "UNBOUND_TARGET",
          "primitives": [
            "check_target_identity"
          ],
          "action": null
        },
        {
          "step": 16,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 17,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "UNBOUND_TARGET",
      "recordedActions": 2,
      "seconds": 85.859,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 18,
        "measured": 18,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 38184,
        "cache_hit_tokens": 28928,
        "cache_miss_tokens": 9256,
        "output_tokens": 549,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.757595,
        "total_tokens": 38733
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 16,
        "repeat_step": 17,
        "period": 1,
        "tool": "query_inventory",
        "fingerprint": "c2636b0d75aaf34884224d5bb471b151cab626ddaa3b7987f4225fcd78f698b4"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 17 步在相同状态下重复了第 16 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 10,
      "planFailures": 9,
      "moves": 2,
      "scored": true
    },
    "72-8": {
      "n": 72,
      "level": 8,
      "required": 3,
      "steps": 6,
      "tools": 20,
      "delivered": 0,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "黑色 27 号",
          "result": "已暂存",
          "step": 2,
          "track": "T11",
          "code": "MOVED",
          "frames": 288,
          "seconds": 9.5583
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
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T06",
            "blocker": "T16",
            "unlocked": 0
          }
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
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 5,
          "tool": "get_object_state",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 6,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "NO_FREE_SPACE",
      "recordedActions": 1,
      "seconds": 47.899,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 7,
        "measured": 7,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 13736,
        "cache_hit_tokens": 10240,
        "cache_miss_tokens": 3496,
        "output_tokens": 313,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.745486,
        "total_tokens": 14049
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 4,
        "repeat_step": 6,
        "period": 2,
        "tool": "query_inventory",
        "fingerprint": "9f25dd76e85c509df4d5cef94cf2cf40d344e293fb839da5570c483fa3221894"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 6 步在相同状态下重复了第 4 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 2 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 2,
      "planFailures": 2,
      "moves": 1,
      "scored": true
    },
    "80-1": {
      "n": 80,
      "level": 1,
      "required": 1,
      "steps": 10,
      "tools": 33,
      "delivered": 0,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "橙色 27 号",
          "result": "未能提起零件",
          "step": 5,
          "track": "T16",
          "code": "LIFT_FAILED",
          "frames": 288,
          "seconds": 9.5583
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
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T25",
            "blocker": "T04",
            "unlocked": 0
          }
        },
        {
          "step": 3,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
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
        },
        {
          "step": 5,
          "tool": "execute_skill",
          "skill": "PushOrRemove",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1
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
          "skill": "RetryTarget",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T25",
            "blocker": "T40",
            "unlocked": 4
          }
        },
        {
          "step": 8,
          "tool": "execute_skill",
          "skill": "TryNextBlocker",
          "ok": false,
          "code": "UNBOUND_TARGET",
          "primitives": [
            "check_target_identity"
          ],
          "action": null
        },
        {
          "step": 9,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 10,
          "tool": "execute_skill",
          "skill": "TryNextBlocker",
          "ok": false,
          "code": "UNBOUND_TARGET",
          "primitives": [
            "check_target_identity"
          ],
          "action": null
        }
      ],
      "lastFailure": "UNBOUND_TARGET",
      "recordedActions": 1,
      "seconds": 71.174,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 11,
        "measured": 11,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 22860,
        "cache_hit_tokens": 16640,
        "cache_miss_tokens": 6220,
        "output_tokens": 400,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.727909,
        "total_tokens": 23260
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 8,
        "repeat_step": 10,
        "period": 2,
        "tool": "execute_skill",
        "fingerprint": "1b89166193557825b6ca0f57fe9558fd3fa6acd12171f7c8ef8bcc9b05ceb8a1"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 10 步在相同状态下重复了第 8 步的 execute_skill 操作，参数及有效回执也相同。系统判定出现周期为 2 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 6,
      "planFailures": 5,
      "moves": 1,
      "scored": true
    },
    "80-2": {
      "n": 80,
      "level": 2,
      "required": 1,
      "steps": 19,
      "tools": 73,
      "delivered": 0,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "黑色 27 号",
          "result": "已暂存",
          "step": 2,
          "track": "T11",
          "code": "MOVED",
          "frames": 288,
          "seconds": 9.5583
        },
        {
          "name": "移至暂存区",
          "object": "蓝色 2 号",
          "result": "已暂存",
          "step": 4,
          "track": "T17",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "绿色 14 号",
          "result": "已暂存",
          "step": 6,
          "track": "T15",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "抓取并放入目标框",
          "object": "蓝色 16 号",
          "result": "CONTACT_REJECTED",
          "step": 8,
          "track": "T05",
          "code": "CONTACT_REJECTED",
          "frames": 301,
          "seconds": 9.9917
        },
        {
          "name": "抓取并放入目标框",
          "object": "蓝色 16 号",
          "result": "未能提起零件",
          "step": 10,
          "track": "T05",
          "code": "LIFT_FAILED",
          "frames": 288,
          "seconds": 9.5583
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
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T05",
            "blocker": "T17",
            "unlocked": 0
          }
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
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 2,
          "corridor": {
            "target": "T05",
            "blocker": "T17",
            "unlocked": 0
          }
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
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 3,
          "corridor": {
            "target": "T05",
            "blocker": "T15",
            "unlocked": 4
          }
        },
        {
          "step": 7,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 8,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": false,
          "code": "CONTACT_REJECTED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 4
        },
        {
          "step": 9,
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
          "step": 10,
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
          "action": 5
        },
        {
          "step": 11,
          "tool": "execute_skill",
          "skill": "RetryTarget",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T05",
            "blocker": "T04",
            "unlocked": 0
          }
        },
        {
          "step": 12,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 13,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 14,
          "tool": "execute_skill",
          "skill": "RetryTarget",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T05",
            "blocker": "T04",
            "unlocked": 0
          }
        },
        {
          "step": 15,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 16,
          "tool": "execute_skill",
          "skill": "RetryTarget",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T05",
            "blocker": "T04",
            "unlocked": 0
          }
        },
        {
          "step": 17,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 18,
          "tool": "execute_skill",
          "skill": "RetryTarget",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T05",
            "blocker": "T04",
            "unlocked": 0
          }
        },
        {
          "step": 19,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "GRIPPER_BLOCKED",
      "recordedActions": 5,
      "seconds": 145.267,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 20,
        "measured": 20,
        "retries": 1,
        "rejected": 0,
        "input_tokens": 47152,
        "cache_hit_tokens": 33280,
        "cache_miss_tokens": 13872,
        "output_tokens": 665,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.705803,
        "total_tokens": 47817
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 17,
        "repeat_step": 19,
        "period": 2,
        "tool": "query_inventory",
        "fingerprint": "a53b32a3e223c7fb1b90d56e5fca8557849d3304c78a0d871ffe095ddcd57f3e"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 19 步在相同状态下重复了第 17 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 2 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 12,
      "planFailures": 10,
      "moves": 3,
      "scored": true
    },
    "80-3": {
      "n": 80,
      "level": 3,
      "required": 1,
      "steps": 10,
      "tools": 30,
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
          "action": null,
          "corridor": {
            "target": "T10",
            "blocker": "T15",
            "unlocked": 0
          }
        },
        {
          "step": 3,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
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
        },
        {
          "step": 5,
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
          "action": null,
          "corridor": {
            "target": "T10",
            "blocker": "T15",
            "unlocked": 0
          }
        },
        {
          "step": 6,
          "tool": "execute_skill",
          "skill": "PushOrRemove",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick"
          ],
          "action": null
        },
        {
          "step": 7,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 8,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 9,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 10,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "GRIPPER_BLOCKED",
      "recordedActions": 0,
      "seconds": 36.433,
      "available": true,
      "media": "orbit",
      "model": "deepseek-flash",
      "usage": {
        "responses": 11,
        "measured": 11,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 21241,
        "cache_hit_tokens": 16384,
        "cache_miss_tokens": 4857,
        "output_tokens": 367,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.771338,
        "total_tokens": 21608
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 9,
        "repeat_step": 10,
        "period": 1,
        "tool": "query_inventory",
        "fingerprint": "b01dc7b2e05f707ea55c4fa4f386342ea050bcce2029bcc7a4b6008b69a35994"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 10 步在相同状态下重复了第 9 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 8,
      "planFailures": 8,
      "moves": 0,
      "scored": true
    },
    "80-4": {
      "n": 80,
      "level": 4,
      "required": 1,
      "steps": 12,
      "tools": 38,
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
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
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
        },
        {
          "step": 5,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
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
          "skill": "PushOrRemove",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick"
          ],
          "action": null
        },
        {
          "step": 8,
          "tool": "execute_skill",
          "skill": "TryNextBlocker",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick"
          ],
          "action": null
        },
        {
          "step": 9,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 10,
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
          "step": 11,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 12,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "GRIPPER_BLOCKED",
      "recordedActions": 0,
      "seconds": 55.66,
      "available": true,
      "media": "orbit",
      "model": "deepseek-flash",
      "usage": {
        "responses": 13,
        "measured": 13,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 25404,
        "cache_hit_tokens": 20608,
        "cache_miss_tokens": 4796,
        "output_tokens": 435,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.811211,
        "total_tokens": 25839
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 11,
        "repeat_step": 12,
        "period": 1,
        "tool": "query_inventory",
        "fingerprint": "3b6e20b8eaf7575be9306d820e8217170b66729fb83cccfe8c161f67d56c813d"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 12 步在相同状态下重复了第 11 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 10,
      "planFailures": 10,
      "moves": 0,
      "scored": true
    },
    "80-5": {
      "n": 80,
      "level": 5,
      "required": 2,
      "steps": 7,
      "tools": 19,
      "delivered": 0,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "橙色 27 号",
          "result": "已暂存",
          "step": 5,
          "track": "T16",
          "code": "MOVED",
          "frames": 288,
          "seconds": 9.5583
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
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T25",
            "blocker": "T04",
            "unlocked": 0
          }
        },
        {
          "step": 3,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 4,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 5,
          "tool": "execute_skill",
          "skill": "PushOrRemove",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "check_target_identity",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1
        },
        {
          "step": 6,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 7,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "NO_FREE_SPACE",
      "recordedActions": 1,
      "seconds": 68.164,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 8,
        "measured": 8,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 14948,
        "cache_hit_tokens": 11392,
        "cache_miss_tokens": 3556,
        "output_tokens": 295,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.762109,
        "total_tokens": 15243
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 6,
        "repeat_step": 7,
        "period": 1,
        "tool": "query_inventory",
        "fingerprint": "97a2b9c7598dcb8b07e0478bb032faaca8627e307c6fa49e7516da3e16d36dea"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 7 步在相同状态下重复了第 6 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 1 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 4,
      "planFailures": 4,
      "moves": 1,
      "scored": true
    },
    "80-6": {
      "n": 80,
      "level": 6,
      "required": 1,
      "steps": 10,
      "tools": 33,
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
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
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
        },
        {
          "step": 5,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 6,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 7,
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
          "action": null,
          "corridor": {
            "target": "T31",
            "blocker": "T30",
            "unlocked": 0
          }
        },
        {
          "step": 8,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 9,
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
          "action": null,
          "corridor": {
            "target": "T31",
            "blocker": "T30",
            "unlocked": 0
          }
        },
        {
          "step": 10,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "GRIPPER_BLOCKED",
      "recordedActions": 0,
      "seconds": 50.91,
      "available": true,
      "media": "orbit",
      "model": "deepseek-flash",
      "usage": {
        "responses": 11,
        "measured": 11,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 21440,
        "cache_hit_tokens": 16768,
        "cache_miss_tokens": 4672,
        "output_tokens": 367,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.78209,
        "total_tokens": 21807
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 8,
        "repeat_step": 10,
        "period": 2,
        "tool": "query_inventory",
        "fingerprint": "3854353b280c664c9305e77c3f8348504e853c32c672776c6c1f3218504618ff"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 10 步在相同状态下重复了第 8 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 2 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 9,
      "planFailures": 9,
      "moves": 0,
      "scored": true
    },
    "80-7": {
      "n": 80,
      "level": 7,
      "required": 2,
      "steps": 11,
      "tools": 34,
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
          "action": null,
          "corridor": {
            "target": "T06",
            "blocker": "T04",
            "unlocked": 0
          }
        },
        {
          "step": 3,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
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
        },
        {
          "step": 5,
          "tool": "execute_skill",
          "skill": "ExposeByPush",
          "ok": false,
          "code": "NO_FREE_SPACE",
          "primitives": [
            "plan_push"
          ],
          "action": null
        },
        {
          "step": 6,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 7,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 8,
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
          "action": null,
          "corridor": {
            "target": "T06",
            "blocker": "T04",
            "unlocked": 0
          }
        },
        {
          "step": 9,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 10,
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
          "action": null,
          "corridor": {
            "target": "T06",
            "blocker": "T04",
            "unlocked": 0
          }
        },
        {
          "step": 11,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "GRIPPER_BLOCKED",
      "recordedActions": 0,
      "seconds": 43.674,
      "available": true,
      "media": "orbit",
      "model": "deepseek-flash",
      "usage": {
        "responses": 12,
        "measured": 12,
        "retries": 0,
        "rejected": 0,
        "input_tokens": 23481,
        "cache_hit_tokens": 18304,
        "cache_miss_tokens": 5177,
        "output_tokens": 438,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.779524,
        "total_tokens": 23919
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 9,
        "repeat_step": 11,
        "period": 2,
        "tool": "query_inventory",
        "fingerprint": "3779615d60e04b02ce500f480d57c1c343865e4e4edabf7b84f6b15440932e53"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 11 步在相同状态下重复了第 9 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 2 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 10,
      "planFailures": 10,
      "moves": 0,
      "scored": true
    },
    "80-8": {
      "n": 80,
      "level": 8,
      "required": 3,
      "steps": 32,
      "tools": 110,
      "delivered": 1,
      "actions": [
        {
          "name": "移至暂存区",
          "object": "黑色 27 号",
          "result": "已暂存",
          "step": 2,
          "track": "T11",
          "code": "MOVED",
          "frames": 288,
          "seconds": 9.5583
        },
        {
          "name": "移至暂存区",
          "object": "蓝色 2 号",
          "result": "已暂存",
          "step": 6,
          "track": "T17",
          "code": "MOVED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "蓝色 3 号",
          "result": "未能提起零件",
          "step": 9,
          "track": "T04",
          "code": "LIFT_FAILED",
          "frames": 280,
          "seconds": 9.2833
        },
        {
          "name": "移至暂存区",
          "object": "橙色 19 号",
          "result": "已暂存",
          "step": 15,
          "track": "T25",
          "code": "MOVED",
          "frames": 301,
          "seconds": 9.9917
        },
        {
          "name": "移至暂存区",
          "object": "绿色 14 号",
          "result": "已暂存",
          "step": 18,
          "track": "T15",
          "code": "MOVED",
          "frames": 288,
          "seconds": 9.5583
        },
        {
          "name": "抓取并放入目标框",
          "object": "蓝色 16 号",
          "result": "已交付",
          "step": 21,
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
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 1,
          "corridor": {
            "target": "T05",
            "blocker": "T17",
            "unlocked": 0
          }
        },
        {
          "step": 3,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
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
        },
        {
          "step": 5,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 6,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 2,
          "corridor": {
            "target": "T05",
            "blocker": "T17",
            "unlocked": 0
          }
        },
        {
          "step": 7,
          "tool": "capture_rgbd",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 8,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 9,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": false,
          "code": "LIFT_FAILED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 3,
          "corridor": {
            "target": "T05",
            "blocker": "T15",
            "unlocked": 0
          }
        },
        {
          "step": 10,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 11,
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
          "step": 12,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 13,
          "tool": "execute_skill",
          "skill": "RetryTarget",
          "ok": false,
          "code": "GRIPPER_BLOCKED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick"
          ],
          "action": null,
          "corridor": {
            "target": "T05",
            "blocker": "T25",
            "unlocked": 0
          }
        },
        {
          "step": 14,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 15,
          "tool": "execute_skill",
          "skill": "ExposeByRemoval",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "plan_pick",
            "execute_grasp"
          ],
          "action": 4
        },
        {
          "step": 16,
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
          "step": 17,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 18,
          "tool": "execute_skill",
          "skill": "PickOrExpose",
          "ok": true,
          "code": "MOVED",
          "primitives": [
            "start_camera",
            "capture_rgbd",
            "check_target_identity",
            "plan_pick",
            "plan_push",
            "plan_pick",
            "execute_grasp"
          ],
          "action": 5,
          "corridor": {
            "target": "T05",
            "blocker": "T15",
            "unlocked": 5
          }
        },
        {
          "step": 19,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 20,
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
          "step": 21,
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
          "action": 6
        },
        {
          "step": 22,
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
          "step": 23,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 24,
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
          "step": 25,
          "tool": "move_to_viewpoint",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 26,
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
          "step": 27,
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
          "action": null,
          "corridor": {
            "target": "T49",
            "blocker": "T63",
            "unlocked": 0
          }
        },
        {
          "step": 28,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 29,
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
          "step": 30,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        },
        {
          "step": 31,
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
          "step": 32,
          "tool": "query_inventory",
          "skill": null,
          "ok": true,
          "code": "OK",
          "primitives": [],
          "action": null
        }
      ],
      "lastFailure": "GRIPPER_BLOCKED",
      "recordedActions": 6,
      "seconds": 175.372,
      "available": true,
      "media": "motion",
      "model": "deepseek-flash",
      "usage": {
        "responses": 33,
        "measured": 33,
        "retries": 1,
        "rejected": 0,
        "input_tokens": 77479,
        "cache_hit_tokens": 56704,
        "cache_miss_tokens": 20775,
        "output_tokens": 1028,
        "unmeasured_input_tokens": 0,
        "models": [
          "deepseek-flash"
        ],
        "hit_rate": 0.731863,
        "total_tokens": 78507
      },
      "auditOk": true,
      "parsed": true,
      "success": false,
      "loop": {
        "first_step": 30,
        "repeat_step": 32,
        "period": 2,
        "tool": "query_inventory",
        "fingerprint": "449b3b61953cd4439098e8699e988d5f00e9a16e8307ff9ca17eb9305878eec2"
      },
      "status": "DECISION_LOOP",
      "stopType": "decision_loop",
      "stopLabel": "决策循环",
      "reason": "第 32 步在相同状态下重复了第 30 步的 query_inventory 操作，参数及有效回执也相同。系统判定出现周期为 2 步的循环并终止本次任务",
      "source": "full",
      "parallel": 8,
      "firstSuccess": false,
      "wrong": 0,
      "recoveries": 16,
      "planFailures": 15,
      "moves": 5,
      "scored": true
    }
  },
  "counts": [
    24,
    32,
    40,
    48,
    56,
    64,
    72,
    80
  ],
  "levels": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8
  ],
  "usage": {
    "responses": 727,
    "measured": 727,
    "retries": 3,
    "rejected": 0,
    "input_tokens": 1502020,
    "cache_hit_tokens": 1122560,
    "cache_miss_tokens": 379460,
    "output_tokens": 25556,
    "unmeasured_input_tokens": 0,
    "models": [
      "deepseek-flash"
    ],
    "hit_rate": 0.747367,
    "total_tokens": 1527576
  },
  "gross": {
    "responses": 737,
    "measured": 737,
    "retries": 3,
    "rejected": 0,
    "input_tokens": 1518251,
    "cache_hit_tokens": 1134592,
    "cache_miss_tokens": 383659,
    "output_tokens": 26081,
    "unmeasured_input_tokens": 0,
    "models": [
      "deepseek-flash"
    ],
    "hit_rate": 0.747302,
    "total_tokens": 1544332
  },
  "archived": 3,
  "additional": {
    "responses": 685,
    "measured": 685,
    "retries": 2,
    "rejected": 0,
    "input_tokens": 1419167,
    "cache_hit_tokens": 1060096,
    "cache_miss_tokens": 359071,
    "output_tokens": 24024,
    "unmeasured_input_tokens": 0,
    "models": [
      "deepseek-flash"
    ],
    "hit_rate": 0.746985,
    "total_tokens": 1443191
  },
  "memory": "c00650059af789d5"
};

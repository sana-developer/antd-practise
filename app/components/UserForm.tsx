'use client'
import { Button, Form, FormProps, Input } from "antd";
import { useState } from "react";

export default function UserForm() {
  const [loading, setLoading] = useState(false);

  type FieldType = {
    first_name?: string;
    last_name?: string;
    password: string;
    confirm_password: string;
  }

  const onFinish: FormProps<FieldType>['onFinish'] = (e) => {
    setLoading(true);

    console.log(e);
    const { confirm_password, ...payload} = e;
    console.log(payload);
    setTimeout(() => {
      console.log('data loaded')
          setLoading(false);
    }, 9000);

  }


  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-zinc">
      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item name="first_name" rules={[{required: true, message: "Please enter first name"}]} label="First Name">
          <Input placeholder="Enter your name" />
        </Form.Item>
        <Form.Item name="last_name" rules={[{required: true, message: "Please enter last name"}]} label="Last Name">
          <Input placeholder="Enter your Last Name" maxLength={6} count={{show: true, max: 6 }} />
        </Form.Item>
        <Form.Item name="password" rules={[{required: true, message: "Please enter first name"}]} label="Password">
          <Input.Password placeholder="admin232#"  />
        </Form.Item>
        <Form.Item name="confirm_password" rules={[{required: true, message: "Please enter first name"},
          ({getFieldValue}) => ({
            validator(_, value) {
              if(!value || getFieldValue('password') === value) return Promise.resolve();

              return Promise.reject(new Error('password do not match'))
            }
          })
        ]} label="Confirm Password" dependencies={['password']}>
          <Input.Password placeholder="admin232#"  />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading}>Submit</Button>
        </Form.Item>
      </Form>
    </div>
  );
}
